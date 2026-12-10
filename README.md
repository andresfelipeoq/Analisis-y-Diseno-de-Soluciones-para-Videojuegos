# Análisis y Diseño de Soluciones para Videojuegos

https://andresfelipeoq.github.io/Analisis-y-Diseno-de-Soluciones-para-Videojuegos/

Sitio web interactivo y responsive para el curso de Análisis y diseño de soluciones para Videojuegos.

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Descripción

Página dinámica con cuatro módulos desplegables. Cada módulo contiene sus temas con explicaciones extensas, ejemplos interactivos y herramientas sugeridas. Incluye un sistema de experiencia (XP) que sube al abrir módulos e interactuar con los ejemplos.

## Módulos

1. Introducción al análisis y diseño de soluciones para videojuegos
2. Modelado del juego y lógica de funcionamiento
3. Diseño de interfaces y experiencia del jugador
4. Planificación y gestión de proyectos de videojuegos

## Tecnologías

Creada con HTML5, CSS3 y JavaScript puro, sin frameworks ni dependencias. Solo se usan Google Fonts (Orbitron y Nunito) con tipografías de respaldo.

### HTML

- Etiquetas semánticas: header, main, section, article, nav-like blocks, footer
- Etiquetas principales: canvas, h1, h2, h3, p, button, a, div, span, script, link, meta
- Atributos: aria-expanded, aria-label, aria-hidden, target, rel, lang, viewport

### CSS

- Variables personalizadas en :root (--sky, --deep, --pale, --ink)
- Selectores de clase, de elemento, de atributo ([data-t="1"]), pseudoelementos (::after) y pseudoclases (:hover, :nth-child)
- Flexbox y CSS Grid, incluida la técnica grid-template-rows 0fr a 1fr para desplegables animados
- Animaciones con @keyframes (pop, blink, bob, shake) y transiciones
- Diseño responsive con media queries y clamp()
- Respeto a prefers-reduced-motion
- position fixed, sticky visual y backdrop-filter

### JavaScript

- Modo estricto, constantes y variables con const y let
- Funciones flecha, destructuración, operador spread y template de datos en arreglos y objetos
- Función auxiliar h() para crear elementos con createElement, append y setAttribute
- Manipulación del DOM: querySelector, classList, replaceChildren, dataset
- Eventos: click, input, change, keydown, gamepadconnected, resize
- Arreglos con map, filter, forEach, slice, sort, includes y Array.from
- IntersectionObserver para animar la aparición de módulos
- Canvas 2D con requestAnimationFrame para el fondo de píxeles
- Objetos y Set para el estado de los simuladores

## Ejemplos interactivos incluidos

- Combinador de género y plataforma
- Recorrido por el ciclo de vida
- Generador de requisitos e historias de jugador
- Máquina de estados, diagrama de decisiones y editor de niveles
- Curva de dificultad (flow), HUD, probador de controles y prototipo navegable
- Constructor de GDD, tablero Kanban, burndown de sprint y simulador de Git

## Estructura

```
index.html
styles.css
script.js
README.md
```

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir index.html en cualquier navegador moderno.

## Licencia

Uso educativo.
