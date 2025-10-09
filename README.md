# Portfolio Personal - Iván Mercado

<img width="1896" height="908" alt="Captura de pantalla 2025-10-08 210506" src="https://github.com/user-attachments/assets/13cf1973-4f04-445b-8b52-ffab6e07a84d" />

## Descripción
Este es mi portfolio profesional en línea, diseñado para mostrar mis habilidades como estudiante de la Licenciatura en Ciencias de la Computación. El sitio destaca mi pasión por la programación, el desarrollo web y la creación de soluciones digitales innovadoras. Incluye secciones sobre mi perfil, proyectos clave, testimonios de referencias y un formulario de contacto para oportunidades de colaboración o freelance.

El diseño es moderno, responsive y accesible, con soporte para modo oscuro/claro, animaciones suaves y navegación intuitiva. Es un sitio estático, ideal para hosting gratuito en plataformas como GitHub Pages o Netlify.

## Características Principales
- **Diseño Responsive**: Adaptable a dispositivos móviles, tablets y desktops usando CSS Grid y Flexbox.
- **Modo Oscuro/Claro**: Toggle dinámico que respeta las preferencias del sistema (con persistencia en localStorage).
- **Efectos Interactivos**:
  - Animación de typewriter en la sección de inicio para resaltar roles ("Estudiante", "Entusiasta de la Tecnología").
  - Smooth scrolling para navegación interna.
  - Menú hamburguesa para móviles.
  - Botón "Volver arriba" que aparece al hacer scroll.
  - Toggle expandible en testimonios de referencias.
- **Formulario de Contacto**: Validación en tiempo real (nombre, email, mensaje) con persistencia de datos en localStorage y integración con Netlify para envíos.
- **Secciones Clave**:
  - **Inicio**: Presentación personal con foto y enlaces sociales.
  - **Sobre Mí**: Biografía, intereses (programación, running) y descarga de CV.
  - **Proyectos**: Tres ejemplos destacados (Asistencia Nuevo Horizonte, UrbanFleet Manager, PowerLeague Tracker) con tags de tecnologías (HTML, CSS, Python) y enlaces a GitHub.
  - **Contacto**: Información de email, teléfono (WhatsApp), ubicación (San Juan, Argentina) y formulario.
  - **Referencias**: Testimonios de ex-empleadores con fotos y toggles para detalles completos. (Testimonios falsos, ya que es un proyecto para una asignatura en la carrera) 
  - **Footer**: Enlaces rápidos, redes sociales y fecha/año dinámicos.
- **Accesibilidad**: Uso de semántica HTML5, alt en imágenes, labels en formulario y contraste de colores WCAG-compliant.

## Tecnologías Utilizadas
- **Frontend**:
  - HTML5 (estructura semántica).
  - CSS3 (variables CSS, Grid/Flexbox, animaciones, temas).
  - Vanilla JavaScript (interactividad, validación, localStorage).
- **Bibliotecas Externas**:
  - Font Awesome 6 (iconos).
  - Google Fonts (Open Sans para tipografía).
- **Herramientas**:
  - Netlify (para manejo de formularios sin backend).
  - GitHub (repositorios de proyectos enlazados).
No se usan frameworks pesados para mantenerlo ligero y rápido (carga < 1s en conexiones estándar).

## Instalación y Ejecución Local

1. **Clona o Descarga el Repositorio**:
  - Si está en GitHub: git clone https://github.com/IvanMercado1/portfolio-personal.git
  - O descarga el ZIP desde la página del repo.

2. **Estructura de Archivos**:

```
portfolio-personal/
├── index.html          # Página principal
├── styles.css          # Estilos y temas
├── script.js           # JavaScript para interactividad
├── images/             # Imágenes (fotos personales, proyectos, avatares)
│   ├── Yo_profesional.jpeg
│   ├── Yo_trabajando.jpeg
│   ├── Nuevo_horizonte.png
│   ├── programacion_python.jpg
│   ├── programacion_python2.jpg
│   ├── Juan_perez.jpg
│   └── ana_gomez.jpg
└── documents/          # Archivos descargables
    └── CV_Genérico.pdf
```

3. **Ejecutar Localmente**:
  - Abre index.html directamente en tu navegador (Chrome, Firefox, etc.).
  - No requiere servidor; todo es estático.
  - Para probar el formulario: Despliega en Netlify (ver abajo) o usa un servidor local como Live Server en VS Code.

4. **Despliegue**:
  - **GitHub Pages**: Sube a un repo, activa Pages en Settings > Pages (elige rama main y /root).
  - **Netlify**: Arrastra la carpeta al sitio de Netlify; configura el formulario automáticamente con data-netlify="true".
  - **Vercel**: npm i -g vercel y vercel deploy (instala CLI si es necesario).
  - URL de ejemplo: https://portfolioivanmercado.netlify.app 

## Proyectos Destacados
- **Asistencia Nuevo Horizonte**: Plataforma web para gestión de asistencia en instituciones educativas (HTML, CSS, Python).
- **UrbanFleet Manager**: Gestión de vehículos de transporte urbano con cálculos de consumo (Python).
- **PowerLeague Tracker**: Administración de torneos eSports y puntajes de jugadores (Python).
Ver más en mi Github.

## Contribución
Este portfolio es personal, pero si encuentras errores o tienes sugerencias (ej. nuevas secciones o optimizaciones), ¡házmelo saber! Abre un issue en el repositorio o contáctame directamente.

## Licencia
Este proyecto está bajo la Licencia MIT. Siéntete libre de usarlo como inspiración o forkearlo para tus propios portfolios. © 2025 Iván Mercado. Todos los derechos reservados para el contenido original.

## Contacto
- **Email**: ivanmercado212@gmail.com
- **LinkedIn**: linkedin.com/in/iván-mercado
- **GitHub**: github.com/IvanMercado1
- **Instagram**: instagram.com/ivanmercado21
- **Teléfono/WhatsApp**: +54 (264) 660-9023
- **Ubicación**: San Juan, Argentina

¡Gracias por visitar mi portfolio! Estoy emocionado por conectar y colaborar en proyectos tecnológicos. 🚀
