# 04. Backlog (Taller ágil, semana 11)

- **Product Owner:** integrante 1 (ejemplo)
- **Scrum Master:** integrante 2 (ejemplo)

| Id | Historia | Criterio de aceptación | Origen | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| H1 | Como estudiante, quiero elegir la hora de una lista para no adivinar cuál está libre | Dado que abro la app, cuando toco una hora libre y "Siguiente", entonces veo los cubículos de esa hora | Encuesta: 8 de 24 no encontraron la hora libre | Debe | S | 1 | Hecha |
| H2 | Como estudiante que estudia en grupo, quiero elegir el cubículo viendo su piso y capacidad para saber si cabemos | Dado que elegí una hora, cuando veo los cubículos, entonces cada uno dice su piso y "hasta N personas" | Línea base T3: 3 de 6; E1, E3, E5 | Debe | S | 1 | Hecha |
| H3 | Como estudiante, quiero revisar y confirmar mi reserva para saber que quedó hecha | Dado que elegí hora y cubículo, cuando toco "Confirmar reserva", entonces veo "Reserva confirmada" con mi reserva, y sigue ahí si cierro y vuelvo a abrir | Línea base T2: 1 de 6; E4 | Debe | M | 1 | Hecha |
| H4 | Como estudiante, quiero ver qué horas y cubículos están ocupados para no elegirlos | Dado que una hora o un cubículo ya está reservado, cuando lo veo, entonces dice "Ocupada" u "Ocupado" y no se puede elegir | Encuesta 8 de 24; línea base: 4 de 6 eligieron una hora ocupada | Debe | M | 1 | Hecha |
| H5 | Como estudiante que estudia en grupo, quiero indicar cuántas personas somos para ver solo los cubículos donde cabemos | Dado que somos 6, cuando elijo "6 personas" y una hora, entonces solo veo cubículos de 6 o más, y el resumen dice "6 personas" | **3 de 5 entrevistados** reservaron uno donde no cabían (E1, E3, E5); encuesta: 15 de 24 reservan para 4 o más | Debe | M | 2 | Pendiente |
| H6 | Como estudiante, quiero cancelar una reserva para liberar el cubículo si ya no lo uso | Dado que tengo una reserva, cuando toco "Cancelar" y lo confirmo, entonces desaparece de "Tus reservas" y la hora vuelve a estar libre | E2: "si no voy, que otro lo use" | Debería | S | 2 | Pendiente |
| H7 | Como estudiante con poco tiempo o dificultad para leer, quiero una opción de texto más grande y frases cortas para reservar sin esfuerzo | Dado que activo "Texto grande", cuando recorro el flujo, entonces todo el texto crece y cada pantalla pide una sola cosa | Definición de "funcionando", punto 4 (W3C COGA) | Debe | M | 3 | Pendiente |
| H8 | Como estudiante, quiero reservar para hoy o para mañana para planificar con anticipación | Dado que abro la app, cuando elijo el día, entonces las horas y el resumen son de ese día | E2 y E5 | Podría | M | 4 | Pendiente |
| H9 | Como estudiante, quiero entrar con mi correo UDLA para que la reserva quede a mi nombre | No esta vez: necesita servidor | E4 | No esta vez | L | | No esta vez |

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 | El flujo principal funciona de punta a punta, publicado | H1, H2, H3, H4 |
| 2 | 13 | Que un grupo grande encuentre un cubículo donde quepa | H5, H6 |
| 3 | 14 | Lectura fácil y un estilo de interacción nuevo (laboratorio) | H7 |
| 4 | 15 | Probar con usuarios y corregir | H8 y correcciones de las pruebas |
