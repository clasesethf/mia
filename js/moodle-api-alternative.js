// MOODLE API - Funciones centralizadas (VERSIÓN ALTERNATIVA)
class MoodleAPI {
    constructor() {
        this.config = this.loadConfig();
        this.userId = null;
        this.userInfo = null;
    }

    // Cargar configuración desde localStorage
    loadConfig() {
        const saved = localStorage.getItem('moodleConfig');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            url: '',
            token: '',
            geminiKey: ''
        };
    }

    // Guardar configuración
    saveConfig(url, token, geminiKey) {
        this.config = { url, token, geminiKey };
        localStorage.setItem('moodleConfig', JSON.stringify(this.config));
    }

    // Verificar si está configurado
    isConfigured() {
        return this.config.url && this.config.token && this.config.geminiKey;
    }

    // Llamada genérica a la API de Moodle
    async call(wsfunction, params = {}) {
        const url = new URL(`${this.config.url}/webservice/rest/server.php`);
        url.searchParams.append('wstoken', this.config.token);
        url.searchParams.append('wsfunction', wsfunction);
        url.searchParams.append('moodlewsrestformat', 'json');

        // Agregar parámetros
        Object.keys(params).forEach(key => {
            const value = params[key];
            if (Array.isArray(value)) {
                value.forEach((item, index) => {
                    if (typeof item === 'object') {
                        Object.keys(item).forEach(subKey => {
                            url.searchParams.append(`${key}[${index}][${subKey}]`, item[subKey]);
                        });
                    } else {
                        url.searchParams.append(`${key}[${index}]`, item);
                    }
                });
            } else {
                url.searchParams.append(key, value);
            }
        });

        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            const data = await response.json();

            if (data && data.exception) {
                throw new Error(data.message || 'Error en la API de Moodle');
            }
            
            return data;
        } catch (error) {
            console.error('Error en llamada a Moodle:', error);
            throw error;
        }
    }

    // === INFORMACIÓN DEL USUARIO ===
    async getSiteInfo() {
        return await this.call('core_webservice_get_site_info');
    }

    async getUserProfile() {
        const siteInfo = await this.getSiteInfo();
        const userProfile = {
            id: siteInfo.userid,
            fullname: siteInfo.fullname,
            email: siteInfo.useremail,
            username: siteInfo.username
        };
        this.userId = userProfile.id;
        this.userInfo = userProfile;
        return userProfile;
    }

    // Alias para getUserProfile
    async getCurrentUser() {
        return await this.getUserProfile();
    }

    // === CURSOS ===
    async getCourses(userid = null) {
        if (!userid) {
            const siteInfo = await this.getSiteInfo();
            userid = siteInfo.userid;
        }
        
        const courses = await this.call('core_enrol_get_users_courses', { userid });
        return courses.filter(c => c.visible === 1);
    }

    async getCourseContents(courseid) {
        return await this.call('core_course_get_contents', { courseid });
    }

    // === TAREAS (ASSIGNMENTS) ===
    async getAssignments(courseids) {
        return await this.call('mod_assign_get_assignments', { courseids });
    }

    async getSubmissions(assignmentids) {
        return await this.call('mod_assign_get_submissions', { assignmentids });
    }

    async getGrades(assignmentids) {
        return await this.call('mod_assign_get_grades', { assignmentids });
    }

    async saveGrade(assignmentid, userid, grade, attemptnumber = 0, feedback = '') {
        // Moodle requiere que attemptnumber sea >= 0
        const validAttempt = attemptnumber >= 0 ? attemptnumber : 0;
        
        // Usar POST para enviar los datos de forma correcta
        const formData = new URLSearchParams();
        formData.append('wstoken', this.config.token);
        formData.append('wsfunction', 'mod_assign_save_grade');
        formData.append('moodlewsrestformat', 'json');
        formData.append('assignmentid', assignmentid);
        formData.append('userid', userid);
        formData.append('grade', grade);
        formData.append('attemptnumber', validAttempt);
        formData.append('addattempt', '1');
        formData.append('workflowstate', '');
        formData.append('applytoall', '1');
        formData.append('plugindata[assignfeedbackcomments_editor][text]', feedback);
        formData.append('plugindata[assignfeedbackcomments_editor][format]', '1');

        try {
            const response = await fetch(`${this.config.url}/webservice/rest/server.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData
            });
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            const data = await response.json();

            if (data && data.exception) {
                throw new Error(data.message || 'Error en la API de Moodle');
            }
            
            return data;
        } catch (error) {
            console.error('Error guardando calificación:', error);
            throw error;
        }
    }

    // === CUESTIONARIOS (QUIZZES) ===
    async getQuizzes(courseids) {
        return await this.call('mod_quiz_get_quizzes_by_courses', { courseids });
    }

    async getQuizAttempts(quizid, status = 'all') {
        return await this.call('mod_quiz_get_user_attempts', { quizid, status });
    }

    async getAttemptData(attemptid) {
        return await this.call('mod_quiz_get_attempt_data', { attemptid });
    }

    async getAttemptReview(attemptid) {
        return await this.call('mod_quiz_get_attempt_review', { attemptid });
    }

    async getQuizAttemptReview(attemptid) {
        return await this.call('mod_quiz_get_attempt_review', { attemptid });
    }

    // === FOROS (FORUMS) ===
    async getForumsByCourses(courseids) {
        return await this.call('mod_forum_get_forums_by_courses', { courseids });
    }

    async getForumDiscussions(forumid) {
        return await this.call('mod_forum_get_forum_discussions', { forumid });
    }

    async getDiscussionPosts(discussionid) {
        return await this.call('mod_forum_get_discussion_posts', { discussionid });
    }

    async addDiscussion(forumid, subject, message, groupid = -1) {
        return await this.call('mod_forum_add_discussion', {
            forumid,
            subject,
            message,
            groupid,
            options: [{
                name: 'discussionpinned',
                value: false
            }]
        });
    }

    async addDiscussionPost(postid, subject, message) {
        return await this.call('mod_forum_add_discussion_post', {
            postid,
            subject,
            message
        });
    }

    // === RECURSOS (PAGES, FILES, URLs) ===
    async getPages(courseids) {
        return await this.call('mod_page_get_pages_by_courses', { courseids });
    }

    async getResources(courseids) {
        return await this.call('mod_resource_get_resources_by_courses', { courseids });
    }

    async getUrls(courseids) {
        return await this.call('mod_url_get_urls_by_courses', { courseids });
    }

    async getFolders(courseids) {
        return await this.call('mod_folder_get_folders_by_courses', { courseids });
    }

    // === ETIQUETAS (LABELS) ===
    async getLabels(courseids) {
        return await this.call('mod_label_get_labels_by_courses', { courseids });
    }

    // === USUARIOS ===
    async getUsersByField(field, values) {
        const params = { field };
        values.forEach((value, index) => {
            params[`values[${index}]`] = value;
        });
        return await this.call('core_user_get_users_by_field', params);
    }

    async getCourseParticipants(courseid) {
        return await this.call('core_enrol_get_enrolled_users', { courseid });
    }

    // === MENSAJERÍA ===
    async getConversations(userid, limitfrom = 0, limitnum = 50) {
        return await this.call('core_message_get_conversations', {
            userid,
            limitfrom,
            limitnum
        });
    }

    async getConversationMessages(userid, conversationid, limitfrom = 0, limitnum = 50) {
        return await this.call('core_message_get_conversation_messages', {
            currentuserid: userid,
            convid: conversationid,
            limitfrom,
            limitnum
        });
    }

    async sendMessageToConversation(conversationid, text) {
        const messages = [{
            text,
            textformat: 1
        }];
        return await this.call('core_message_send_messages_to_conversation', {
            conversationid,
            messages
        });
    }

    // SOLUCIÓN ALTERNATIVA: Contar mensajes no leídos desde las conversaciones
    async getUnreadConversationsCount() {
        try {
            // Método 1: Intentar usar la función directa (sin parámetros)
            try {
                const result = await this.call('core_message_get_unread_conversations_count');
                if (typeof result === 'number') {
                    return result;
                }
            } catch (e) {
                console.log('Método 1 falló, intentando alternativa...');
            }

            // Método 2: ALTERNATIVA - Obtener conversaciones y contar las no leídas
            if (!this.userId) {
                await this.getCurrentUser();
            }
            
            const conversationsData = await this.getConversations(this.userId, 0, 100);
            
            if (!conversationsData || !conversationsData.conversations) {
                return 0;
            }

            // Contar conversaciones con mensajes no leídos
            const unreadCount = conversationsData.conversations.reduce((count, conv) => {
                return count + (conv.unreadcount || 0);
            }, 0);

            return unreadCount;

        } catch (error) {
            console.warn('No se pudo obtener contador de mensajes no leídos:', error.message);
            return 0; // Retornar 0 en lugar de fallar
        }
    }

    async searchUsers(query, limitfrom = 0, limitnum = 20) {
        if (!this.userId) {
            await this.getCurrentUser();
        }
        
        return await this.call('core_message_message_search_users', {
            userid: this.userId,
            search: query,
            limitfrom,
            limitnum
        });
    }

    async createConversation(userid) {
        if (!this.userId) {
            await this.getCurrentUser();
        }
        
        const conversations = await this.getConversations(this.userId);
        
        const existing = conversations.conversations?.find(conv => 
            conv.members.some(member => member.id === userid)
        );
        
        if (existing) {
            return existing;
        }
        
        const messages = [{
            touserid: userid,
            text: 'Hola',
            textformat: 1
        }];
        
        const result = await this.call('core_message_send_instant_messages', {
            messages
        });
        
        const newConversations = await this.getConversations(this.userId);
        return newConversations.conversations?.[0];
    }

    // === CALIFICACIONES (GRADES) ===
    async getGradeItems(courseid) {
        return await this.call('core_grades_get_grade_items', { courseid });
    }

    async getCourseGrades(courseid, userid = null) {
        return await this.call('gradereport_user_get_grade_items', { 
            courseid,
            userid: userid || this.userId
        });
    }

    async getGradesTable(courseid, userid = null) {
        return await this.call('gradereport_user_get_grades_table', {
            courseid,
            userid: userid || this.userId
        });
    }

    async getCourseGradesOverview() {
        return await this.call('gradereport_overview_get_course_grades', {
            userid: this.userId
        });
    }

    async updateGrades(courseid, grades) {
        return await this.call('core_grades_update_grades', {
            source: 'manual',
            courseid,
            grades
        });
    }

    // === MENSAJES ===
    async sendMessage(touserid, message) {
        return await this.call('core_message_send_instant_messages', {
            messages: [{
                touserid,
                text: message,
                textformat: 1
            }]
        });
    }

    // === CALENDARIO ===
    async getCalendarEvents(courseids = []) {
        const events = await this.call('core_calendar_get_calendar_events', {
            options: {
                userevents: 1,
                siteevents: 1
            },
            events: {
                courseids
            }
        });
        return events.events || [];
    }

    // === BLOQUES Y CONTENIDO ===
    async getBlocks(courseid) {
        return await this.call('core_block_get_course_blocks', { courseid });
    }

    // === BÚSQUEDA ===
    async searchCourses(query) {
        return await this.call('core_course_search_courses', {
            criterianame: 'search',
            criteriavalue: query
        });
    }
}

// Exportar instancia global
const moodleAPI = new MoodleAPI();
