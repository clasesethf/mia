# 🎓 DIANOIA - Plataforma Educativa con IA para Moodle

## 📋 Descripción del Proyecto

DIANOIA es una plataforma web modular que te permite gestionar y corregir contenido de Moodle con asistencia de Inteligencia Artificial. El proyecto está dividido en múltiples páginas HTML para mantener el código organizado y escalable.

## 🎨 Diseño

La aplicación usa los colores del logo de DIANOIA:
- Azul principal: `#4A9FD8`
- Azul oscuro: `#2E7BB4`
- Azul claro: `#6BB5E5`

## 📁 Estructura del Proyecto

```
dianoia-moodle/
├── index.html              ← Página principal (Home con lista de materias)
├── course-detail.html      ← Detalle de materia con todos los recursos
├── assignments.html        ← Gestión completa de tareas (por crear)
├── quizzes.html           ← Gestión completa de cuestionarios (por crear)
├── forums.html            ← Gestión completa de foros (por crear)
├── resources.html         ← Gestión de archivos y páginas (por crear)
│
├── css/
│   └── styles.css         ← Estilos centralizados con colores DIANOIA
│
└── js/
    ├── moodle-api.js      ← Todas las funciones de API de Moodle
    ├── gemini-api.js      ← Todas las funciones de IA
    └── utils.js           ← Utilidades comunes
```

## 🚀 Cómo Usar

### 1. Configuración Inicial

1. **Coloca todos los archivos** en una carpeta de tu computadora
2. **Asegúrate de tener**:
   - Token de API de Moodle
   - API Key de Google Gemini (gratuita)
3. **Abre** `index.html` en tu navegador

### 2. Primera Conexión

1. Ingresa tus credenciales:
   - URL de Moodle (ej: `https://moodle.universidad.edu.ar`)
   - Token de Moodle
   - API Key de Gemini
2. Haz clic en "Conectar con Moodle"
3. El sistema guardará tu configuración en el navegador

### 3. Navegación

**Desde el Home (index.html):**
- Verás todas tus materias en tarjetas
- Haz clic en cualquier materia para ver sus recursos
- Usa la búsqueda para filtrar materias

**Desde el Detalle de Materia (course-detail.html):**
- Verás 6 tabs con diferentes tipos de recursos:
  - 📝 Tareas
  - ❓ Cuestionarios
  - 💬 Foros
  - 📄 Páginas
  - 📁 Archivos
  - 🏷️ Etiquetas
- Cada tab tiene botones para ver más detalles o gestionar el recurso

## ✨ Funcionalidades Principales

### Ya Implementadas ✅

1. **Conexión con Moodle**: Autenticación y obtención de datos
2. **Vista de Materias**: Lista completa de tus cursos
3. **Estadísticas**: Contadores de recursos por materia
4. **Vista de Recursos**: Visualización de tareas, cuestionarios, foros, páginas, archivos
5. **Búsqueda y Filtros**: Buscar materias por nombre
6. **Generación de Contenido con IA**: Crear contenido para páginas
7. **Diseño Responsive**: Funciona en móviles y tablets

### Por Implementar 🚧

Las siguientes páginas están **pendientes de creación**:

1. **assignments.html**: 
   - Ver todas las entregas
   - Corregir con IA
   - Asignar calificaciones
   - Gestión de feedback

2. **quizzes.html**:
   - Ver intentos de estudiantes
   - Analizar respuestas con IA
   - Estadísticas de desempeño

3. **forums.html**:
   - Ver discusiones completas
   - Moderar con IA
   - Responder automáticamente
   - Crear nuevos temas

4. **resources.html**:
   - Gestión de archivos
   - Editar páginas con IA
   - Organizar recursos

## 🤖 Funciones de IA Disponibles

El archivo `gemini-api.js` incluye las siguientes funciones:

1. `analizarTrabajo()` - Analiza trabajos estudiantiles
2. `analizarCuestionario()` - Evalúa respuestas de cuestionarios
3. `moderarDiscusion()` - Modera foros
4. `generarRespuestaForo()` - Responde en foros
5. `generarContenidoPagina()` - Crea contenido educativo
6. `generarPreguntas()` - Crea preguntas de evaluación
7. `analizarParticipacion()` - Analiza actividad de estudiantes
8. `resumirContenido()` - Resume textos largos
9. `analizarSimilitud()` - Detecta posible plagio
10. `generarFeedbackPersonalizado()` - Feedback individualizado

## 📝 Próximos Pasos Sugeridos

### Opción 1: Completar las páginas faltantes

Te puedo ayudar a crear:
1. `assignments.html` - Gestión completa de tareas con corrección IA
2. `quizzes.html` - Gestión de cuestionarios con análisis IA
3. `forums.html` - Gestión de foros con moderación IA
4. `resources.html` - Gestión de recursos con edición IA

### Opción 2: Agregar más funcionalidades

- Sistema de notificaciones
- Exportación de reportes en PDF
- Dashboard de analytics
- Sistema de rúbricas personalizables
- Integración con Google Drive

### Opción 3: Mejorar las existentes

- Agregar más filtros y búsquedas
- Mejorar la visualización de datos
- Agregar gráficos y estadísticas
- Optimizar el rendimiento

## 🔧 Personalización

### Cambiar colores

Edita `/css/styles.css` y modifica las variables CSS:

```css
:root {
    --dianoia-blue: #4A9FD8;        /* Tu color principal */
    --dianoia-blue-dark: #2E7BB4;   /* Color oscuro */
    --dianoia-blue-light: #6BB5E5;  /* Color claro */
}
```

### Agregar nuevas materias con prompts específicos

Edita `/js/gemini-api.js` y agrega más casos en las funciones de IA.

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura de las páginas
- **CSS3**: Estilos y diseño responsive
- **JavaScript (Vanilla)**: Lógica de la aplicación
- **Moodle Web Services API**: Integración con Moodle
- **Google Gemini API**: Inteligencia Artificial

## 📱 Compatibilidad

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Dispositivos móviles

## ⚠️ Importante

1. **Seguridad**: Nunca compartas tus tokens públicamente
2. **Backup**: El sistema guarda credenciales en `localStorage`
3. **Límites**: Gemini gratuito tiene límites de uso (60 req/min)
4. **Privacidad**: Todo se ejecuta en tu navegador

## 🆘 Soporte

Si necesitas ayuda:
1. Revisa los archivos de documentación originales (CONFIG.md, README.md)
2. Abre las herramientas de desarrollador (F12) para ver errores
3. Verifica que tus credenciales sean correctas

## 📄 Licencia

Uso personal y educativo. Para uso comercial, consultar con el autor.

---

**Desarrollado con ❤️ para facilitar la labor docente**

¿Qué página te gustaría que creemos primero? 
- assignments.html (tareas)
- quizzes.html (cuestionarios)  
- forums.html (foros)
- resources.html (recursos)
