# 01. Persona y hallazgos del Progreso 1

> Datos inventados para la clase.

## Persona

| Campo | Contenido |
|---|---|
| Nombre y edad | Daniela, 20 años |
| Ocupación y contexto | Estudiante de 4.º semestre de Ingeniería de Software. Reserva entre clases, desde el celular, para estudiar con su grupo de proyecto |
| Objetivo con la interfaz | "Saber en un minuto si hay un cubículo para los cuatro a la hora que salimos de clase" |
| Frustraciones | No sabe qué horas están libres hasta enviar el formulario; tiene que recordar el código del cubículo; no sabe si caben todos |
| Dispositivo y habilidades | Celular; usa apps a diario, pero no tiene paciencia con formularios largos |
| De dónde sale | Encuesta (n = 24) y entrevistas E1 a E5 (ver `02-investigacion.md`) |

## Escenario

Daniela sale de clase a las 9:50 con su grupo. Tienen que avanzar el proyecto mañana de 10:00 a 11:00. Desde el pasillo abre la reserva en el celular, elige la hora, ve qué cubículos caben cuatro personas, confirma y le muestra la confirmación al grupo antes de entrar a la siguiente clase.

## Hallazgos de la evaluación heurística (Nielsen)

| # | Heurística | Problema observado (pantalla y elemento) | Gravedad (0 a 4) |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | El formulario no muestra qué horas están ocupadas; el error aparece al enviar | 4 |
| 2 | Reconocer antes que recordar | Pide escribir el código del cubículo (C-201) en lugar de elegirlo de una lista | 3 |
| 3 | Prevención de errores | Permite elegir un cubículo de 4 personas para un grupo de 6 | 3 |
| 4 | Visibilidad del estado del sistema | Al enviar, solo dice "Solicitud recibida": no queda claro si la reserva está hecha | 3 |

## Patrones de Tidwell que usaron o propusieron

- **Asistente (Wizard):** un paso por pantalla (hora, cubículo, confirmar), con "Atrás" en cada paso.
- **Gratificación instantánea:** la confirmación muestra la reserva hecha en el momento.
- **Hacerlo y revisarlo (Preview):** la pantalla Confirmar reserva muestra todo y permite "Cambiar" la hora o el cubículo.
