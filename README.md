# aniamciones-web

MotionVault es una aplicación estática: abre `index.html` en el navegador. No requiere instalar dependencias ni compilar.

## Estructura

- `index.html`: estructura de la interfaz y carga de recursos.
- `css/styles.css`: estilos de la aplicación.
- `css/animation-styles.css`: estilos de las animaciones de demostración.
- `js/animation-data.js`: catálogo de animaciones.
- `js/animation-hooks.js`: interacciones de las demostraciones.
- `js/app.js`: estado, renderizado y eventos de la aplicación.

Los scripts se cargan en orden desde `index.html`; conserva ese orden al agregar archivos.