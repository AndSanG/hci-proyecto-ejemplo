# 05. Sprints

> Ejemplo de clase: integrantes, ficha del vecino y commits son ilustrativos.

## Sprint 1 (semana 12)

- **Objetivo:** el flujo principal funciona de punta a punta, publicado.
- **Historias:** H1, H2, H3, H4.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H1 | Pantalla Elegir hora con las 4 franjas del Figma | integrante 3 | H1: elegir la hora |
| H2 | Pantalla Elegir cubículo con piso y capacidad | integrante 3 | H2: elegir el cubículo |
| H3 | Confirmar reserva con "Cambiar", y pantalla Reserva confirmada con "Tus reservas" guardadas en el navegador | integrante 4 | H3: confirmar y guardar |
| H4 | "Ocupada" y "Ocupado" en horas y cubículos ya reservados | integrante 4 | H4: horas y cubículos ocupados |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** Sí, sin ayuda.
- **Dónde se trabó:** buscó a qué hora quedaba libre el Cubículo 2 volviendo atrás varias veces.
- **Sugerencia:** "que diga cuántos somos antes de elegir" (coincide con H5).

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| Pantalla "Reserva confirmada" después de confirmar | La dejamos | Línea base T2: 5 de 6 no sabían si quedó hecha; E4 |
| "Ocupada" y "Ocupado" en las opciones | La dejamos | 8 de 24 no encontraron la hora libre; 4 de 6 eligieron una ocupada |
| "4 personas" fijo en los subtítulos, como en el Figma | La corregimos en el sprint 2 (H5) | 3 de 5 entrevistados no cabían en el cubículo; ficha del vecino |

### Fidelidad al cerrar el sprint

- **Cómo se ve:** alta (textos, colores y tipografía del Figma).
- **Qué hace:** media (el flujo funciona y se guarda; la disponibilidad de otros estudiantes es de ejemplo).

### Al cerrar: qué sigue y qué nos frena

Sigue H5 (cuántas personas) y H6 (cancelar). Nos frena: no tenemos la disponibilidad real de la biblioteca, así que seguimos con datos de ejemplo.

## Sprint 2 (semana 13)

- **Objetivo:** que un grupo grande encuentre un cubículo donde quepa.
- **Historias:** H5, H6.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H5 | Pantalla "¿Cuántas personas son?" al inicio; Elegir cubículo muestra solo los que caben y los subtítulos y el resumen dicen el número elegido | integrante 1 | H5: elegir cuántas personas son |

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| Pantalla nueva "¿Cuántas personas son?" | La dejamos | 3 de 5 entrevistados no cabían en el cubículo que reservaron |

### Cambios de la plantilla (no son historias)

- **Vista: celular** (`docs/DESIGN.md`, Layout): en el computador la app se ve dentro de un marco de celular, sin diseñar versión de escritorio. Dato: el Figma solo tiene pantallas de teléfono y 19 de 24 reservan desde el celular.
- **Instalable:** `manifest.json` con el nombre de la app e ícono propio en `img/` (una puerta, el cubículo), para agregarla a la pantalla de inicio.
- **Skills de diseño** en `.agents/skills/`: `interface-design` e `interface-evaluation` (ver `prompts/03-revisar.md`).
