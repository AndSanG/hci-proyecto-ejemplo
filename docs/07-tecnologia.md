# 07. Tecnología

## Qué usamos y por qué

La plantilla del curso: HTML, CSS y JavaScript sin build, construida con un agente de IA (Claude Code y Copilot) y publicada en GitHub Pages. La elegimos porque se abre con doble clic, no hay nada que instalar y funciona igual en el laboratorio y en casa. Limitación: sin servidor, las reservas se guardan solo en el navegador de cada persona (`localStorage`); otro celular no ve las reservas de los demás.

## Cómo se ejecuta

Doble clic en `index.html`, o en VS Code y Codespaces, clic derecho en `index.html` y *Open with Live Server*.

## Cómo se publica

GitHub Pages desde la rama `main` y la carpeta raíz: https://andsang.github.io/hci-proyecto-ejemplo/. Cada commit que se sube a `main` se publica solo en 1 o 2 minutos.

## Qué tendría que saber otra persona para seguir

- Cada pantalla es una `<section data-pantalla="...">` de `index.html`; `js/app.js` muestra la que pide el enlace `#/nombre`.
- La lógica de la reserva está en `js/reserva.js` y los datos de los cubículos al inicio de ese archivo.
- `js/datos.js` guarda y lee las reservas en `localStorage` con una sola clave.
- Colores y tamaños, solo en `css/tokens.css` (salen de `docs/DESIGN.md`).
- La rama `demo-h5` tiene la historia H5 ya hecha, de respaldo para la clase.
