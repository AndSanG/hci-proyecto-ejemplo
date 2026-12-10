# 00. El proyecto

> **Ejemplo de clase.** Este proyecto y sus datos son inventados para mostrar cómo se llena la plantilla. En su proyecto van sus propios datos del P1 y del P2.

## Nombre de la aplicación

Reserva de cubículos, Biblioteca UDLA.

## El problema

Los estudiantes que estudian en grupo necesitan un cubículo de la biblioteca a una hora concreta. Hoy lo reservan con un formulario que pide el código del cubículo y la hora sin mostrar cuáles están libres: muchos eligen una hora ocupada y se enteran al final, o terminan dando vueltas por la biblioteca.

## La interfaz original

- **Qué es:** formulario web de reserva de la biblioteca (caso ficticio).
- **Tarea principal que evaluamos:** reservar un cubículo para mañana, para un grupo de 4, de 10:00 a 11:00.
- **Captura:** no se incluye (caso ficticio).

## Qué significa "funcionando" en este proyecto

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

## Fuera de alcance

- Inicio de sesión con el correo de la UDLA (se simula un solo usuario por navegador).
- Disponibilidad real de la biblioteca: las ocupaciones de otros estudiantes son datos de ejemplo fijos en `js/reserva.js`.
- Reservas para otros días que no sean "mañana" (queda como historia "Podría").
