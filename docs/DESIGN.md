---
version: alpha
name: Reserva de cubículos, Biblioteca UDLA
description: Clara y rápida, para estudiantes que reservan desde el celular entre clases. Fondo blanco, opciones en gris claro y un solo rojo UDLA para lo elegido y la acción principal.
colors:
  primary: "#8f0000"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#f2f2f2"
  on-surface: "#111111"
  on-surface-muted: "#555555"
  line: "#cccccc"
  frame: "#222222"
  backdrop: "#e6e6e6"
  success: "#2e7d32"
  error: "#c62828"
  focus: "#1565c0"
typography:
  title:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 4px
  md: 6px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 56px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  option:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 48px
  option-selected:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de la app, tomado del Figma *HCI S7 - Demo Figma cubículo biblioteca* (capturas en `figma/`). Los valores del encabezado coinciden con `css/tokens.css`.

## Overview

Una sola tarea, rápida y en el celular: elegir hora, cubículo y confirmar. Nada decorativo. Lo elegido siempre se ve (borde y texto rojo).

## Colors

- **Primary (#8f0000):** botón principal, borde y texto de la opción elegida, enlaces "Cambiar". Nada más.
- **Surface-alt (#f2f2f2):** fondo de opciones y tarjetas.
- **On-surface (#111111)** para títulos y texto; **on-surface-muted (#555555)** para subtítulos y detalles. Los dos pasan AA sobre blanco y sobre #f2f2f2.
- **Success y error:** solo en avisos, siempre con texto.

## Typography

Inter (Google Fonts), con Arial de respaldo. Títulos 24 px en negrita; texto y botones 16 px.

## Layout

Celular primero (390 px), una columna con márgenes de 24 px. Botones abajo: "Atrás" (secundario) encima de la acción principal. 

**Vista:** `celular`. El Figma solo tiene pantallas de teléfono (390 × 844) y la reserva se hace entre clases, desde el celular (persona; encuesta: 19 de 24 reservan desde el celular). No se diseña versión de escritorio: en el computador la app se ve dentro de un marco de celular (`phone-frame`), activado con `data-vista="celular"` en `index.html`.

## Components

- **Opción de hora:** 48 px de alto, fondo gris, texto normal; elegida: borde de 2 px y texto rojo en negrita.
- **Tarjeta de cubículo:** nombre en negrita y debajo "Piso N · hasta N personas"; elegida: borde rojo.
- **Botón principal:** 56 px, rojo, texto blanco en negrita. **Botón secundario:** 48 px, borde y texto rojo.
- **Ocupado:** opción gris con el texto "Ocupada" u "Ocupado", sin poder elegirse.

## Do's and Don'ts

- Sí: un solo botón principal por pantalla.
- Sí: decir "Ocupada" con texto, no solo con color.
- No: elegir por defecto una hora o un cubículo que el usuario no tocó.
