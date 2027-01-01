# aniamciones-web

MotionVault es una aplicación estática: abre `index.html` en el navegador (inicio); la bóveda está en `app.html`. No requiere instalar dependencias ni compilar.

## Estructura

- `index.html`: página de inicio (`css/home.css`).
- `app.html`: interfaz de la bóveda y carga de recursos.
- `css/styles.css`: variables, reset y estilos base.
- `css/sidebar.css`: estructura de la barra lateral y catálogo.
- `css/controls.css`: botones y controles comunes.
- `css/workspace.css`: escenario, código y galería.
- `css/modal.css`: modal y reglas responsivas.
- `css/animation-styles.css`: estilos de las animaciones de demostración.
- `js/animation-data.js`: catálogo de animaciones.
- `js/animation-hooks.js`: interacciones de las demostraciones.
- `js/app/state.js`: estado, persistencia, filtros y referencias DOM.
- `js/app/render.js`: renderizado de listas, galería y escenario.
- `js/app/modal.js`: creación y edición de animaciones propias.
- `js/uiverse-components.js`: componentes comunitarios registrados en la bóveda.
- `js/uiverse-code-loader.js`: carga bajo demanda del código fuente por categoría.
- `js/uiverse-code/`: código HTML/CSS original, dividido en paquetes por categoría.
- `js/app.js`: eventos de la interfaz y arranque.

La pestaña **Galaxy** separa los 2.571 componentes comunitarios de Uiverse
Galaxy de las secciones **UI / UX** y **Animaciones**. Siguen disponibles en
**Todo**, la galería y el inspector, con vista previa aislada y atribución a
Uiverse.io y a su autor. Los grupos con más de 20 elementos se dividen en
páginas para mantener manejable la lista lateral.

Los scripts se cargan en orden desde `app.html`; conserva ese orden al agregar archivos.