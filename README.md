# Portafolio · Alejandra Patiño (Technical Writer)

Sitio estático (HTML, CSS y JavaScript sin compilar). Idiomas: EN (por defecto), ES y PT.

## Publicar en GitHub Pages
1. Crea un repositorio y sube estos archivos a la rama `main`.
2. En *Settings → Pages* elige *GitHub Actions* (el flujo `.github/workflows/pages.yml` ya está incluido).
3. La sección GitHub se llena sola con tus repositorios públicos. En `assets/js/config.js` (`ocultarRepos`) puedes excluir los que no quieras mostrar.

## Estructura por pestañas
Inicio (portada + 01 Documentación + 02 Hoja de vida) · Proyectos · GitHub · Diseño · Videos · Contacto. La navegación usa el hash de la URL (`#projects`, `#videos`…), así que cada pestaña se puede enlazar directamente.

## Videos (Remotion)
El video de flujo de pago está dentro de 01 Documentación, el de la hoja de vida dentro de 02 Hoja de vida, y la presentación animada se abre desde el botón de la portada. Todos tienen botón de pantalla completa (también doble clic sobre el video). La pestaña Videos reúne los tres.
Los MP4 están en `assets/video/`. El código fuente está en `video-src/`: entra a esa carpeta, ejecuta `npm install` y luego `npm run studio` para editarlos o `npm run render:intro` (también `render:api`, `render:cv`) para volver a renderizarlos.

## Dónde editar
- `assets/js/content.js`: todos los textos en EN/ES/PT, experiencia, habilidades, proyectos y la guía de Stripe.
- `assets/js/config.js`: correo, LinkedIn, usuario de GitHub y diseños de Canva (miniaturas en `thumb`).
- `assets/img/portada.jpg`: imagen de portada a pantalla completa (usa una de mayor resolución si la tienes).
- `assets/downloads/`: colección de Postman de la guía.

## Miniaturas de Canva
Las miniaturas de `config.js` se cargan desde Canva y pueden caducar. Para que sean permanentes, exporta cada diseño como PNG/JPG, guárdalo en `assets/img/canva/` y cambia `thumb` por la ruta local (por ejemplo `assets/img/canva/tierra-y-norma.jpg`). Si una miniatura no carga, se muestra un recuadro de color con una estrella.

Librerías: GSAP + ScrollTrigger y lottie-web (en `assets/js/vendor/`).
