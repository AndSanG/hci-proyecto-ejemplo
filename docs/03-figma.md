# 03. Prototipo de Figma

- **Enlace al archivo de Figma:** *HCI S7 - Demo Figma cubículo biblioteca* (archivo del docente, se muestra en clase).
- **Flujo principal:** Elegir hora → Elegir cubículo → Confirmar reserva.

## Pantallas

### Pantalla 1: Elegir hora

![Elegir hora](figma/01-elegir-hora.png)

- **Para qué sirve:** elegir la franja de una hora.
- **Textos exactos:** título "Elegir hora"; subtítulo "Mañana · 4 personas"; opciones "09:00 a 10:00", "10:00 a 11:00", "11:00 a 12:00", "12:00 a 13:00"; botón "Siguiente".
- **Qué pasa al tocar:** una opción queda marcada (borde y texto rojo); "Siguiente" lleva a Elegir cubículo.

### Pantalla 2: Elegir cubículo

![Elegir cubículo](figma/02-elegir-cubiculo.png)

- **Para qué sirve:** elegir el cubículo para la hora elegida.
- **Textos exactos:** título "Elegir cubículo"; subtítulo "Mañana, 10:00 a 11:00 · 4 personas" (con la hora elegida); tarjetas "Cubículo 1" con "Piso 2 · hasta 4 personas", "Cubículo 2" con "Piso 2 · hasta 6 personas", "Cubículo 3" con "Piso 3 · hasta 4 personas"; botones "Atrás" y "Confirmar".
- **Qué pasa al tocar:** la tarjeta elegida queda marcada; "Atrás" vuelve a Elegir hora; "Confirmar" lleva a Confirmar reserva.

### Pantalla 3: Confirmar reserva

![Confirmar reserva](figma/03-confirmar-reserva.png)

- **Para qué sirve:** revisar antes de confirmar.
- **Textos exactos:** título "Confirmar reserva"; subtítulo "Revisa los datos de tu reserva."; bloques "Día y personas" / "Mañana · 4 personas", "Hora" / la hora elegida con "Cambiar", "Cubículo" / el cubículo elegido y su detalle con "Cambiar"; ayuda "Puedes cambiar la hora o el cubículo antes de confirmar."; botones "Atrás" y "Confirmar reserva".
- **Qué pasa al tocar:** "Cambiar" lleva a la pantalla de la hora o del cubículo; "Confirmar reserva" guarda la reserva.

## Pantallas y textos agregados en el código (no están en el Figma)

Cada uno con el dato que lo justifica (ver también `05-sprints.md`).

| Qué | Textos | Dato |
|---|---|---|
| Pantalla "Reserva confirmada", después de "Confirmar reserva" | Título "Reserva confirmada"; "Tu cubículo está reservado:"; lista "Tus reservas"; botón "Hacer otra reserva" | Línea base T2: 5 de 6 no sabían si la reserva quedó hecha; E4 |
| Pantalla "¿Cuántas personas son?" antes de Elegir hora (H5); el "4 personas" fijo pasa a ser el número elegido, con "Cambiar" en Confirmar reserva | Título "¿Cuántas personas son?"; "Te mostramos solo los cubículos donde caben."; opciones "2 personas" a "6 personas"; botón "Siguiente" | 3 de 5 entrevistados reservaron uno donde no cabían (E1, E3, E5); ficha del vecino del sprint 1 |
| Horas y cubículos ocupados | En la opción: "Ocupada" o "Ocupado"; no se pueden elegir | Encuesta: 8 de 24 no encontraron la hora libre; línea base: 4 de 6 eligieron una hora ocupada |

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Elegir la hora de una lista en lugar de escribirla | 8 de 24 no encontraron la hora libre | Elegir hora |
| Elegir el cubículo de tarjetas con piso y capacidad, en lugar de escribir el código | Línea base T3: 3 de 6; E1, E3 y E5 | Elegir cubículo |
| Pantalla de revisión con "Cambiar" | Línea base T2: 1 de 6 | Confirmar reserva |
