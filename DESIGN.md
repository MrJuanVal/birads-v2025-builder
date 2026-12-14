---
version: alpha
name: Bohitio
description: Identidad visual clínica y de IA radiológica inspirada en el Bohitío taíno-dominicano, las 12 Divisiones y la serenidad de sala PACS.
colors:
  ink: "#0B1315"
  primary: "#0F4C45"
  primaryHover: "#0A3833"
  tertiary: "#B45309"
  earth: "#9A3412"
  neutral: "#F7F6F2"
  surface: "#FFFFFF"
typography:
  h1:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: 6px
  md: 10px
  lg: 14px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primaryHover}"
    textColor: "{colors.surface}"
  button-accent:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px
---

## Overview

**Bohitío** une el rigor físico-semiológico de la radiología diagnóstica con la raíz cultural dominicana: el *Bohitío* era el médico-sanador y vidente capaz de mirar dentro del cuerpo. La interfaz prioriza legibilidad post-guardia, cero fatiga visual y autoridad clínica.

## Colors

- **Obsidiana PACS (`#0B1315`):** Tinta principal y oscuridad descansada de sala de lectura.
- **Jade Guayacán (`#0F4C45` / `#0A3833`):** Color primario clínico (contraste `9.7:1` AAA con `#FFFFFF`).
- **Ámbar Guanín (`#B45309`):** Aleación taína oro-cobre para CTAs de conversión y alertas diagnósticas (`5.02:1` AA con `#FFFFFF`).
- **Terracota Cemí (`#9A3412`):** Énfasis secundario cálido.
- **Piedra Caliza Coralina (`#F7F6F2`):** Lienzo antirreflejo que reduce fatiga ocular frente al blanco puro.

## Typography

- `Inter` (con fallback a fuentes del sistema) para máxima legibilidad en pantallas clínicas y móviles.

## Layout

- Contenedores centrados (`1040px`–`1200px`), tarjetas limpias con borde sutil y jerarquía de lectura rápida.

## Shapes

- Radios moderados (`6px`–`14px`) sin ornamentos innecesarios.

## Components

- `button-primary` (`Jade Guayacán`) para acciones principales y `button-accent` (`Ámbar Guanín`) para llamadas a la acción secundarias.

## Do's and Don'ts

- **Do:** Mantener contraste WCAG AA/AAA y cero PHI en cualquier vista pública.
- **Don't:** Usar blancos clínicos deslumbrantes de fondo ni nombres internos de motores en interfaces públicas.
