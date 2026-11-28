# Session log

Append-only. One entry per completed story, critical bug fix or deploy. Rules: `.agents/instructions/agent-project.md`.

Entry format:

    ## YYYY-MM-DD - Short title
    - What: ...
    - Why: ...
    - Next: ...

---

## 2026-11-27 - Migración a Next, saltos 1 y 2a, y correcciones de diseño
- What: PR #13, #16, #17 y #18 fusionados en main: Next y Bun, rutas de Next, texto de ejemplo, interruptores, desplegables y botones de volver.
- Why: llevar Escuadra a la base de project_template sin cambiar la app, y corregir lo visto en la revisión.
- Next: cerrar el salto 2b (rama migracion/salto-2b): verificar WebKit, tarea 15 y PR. Ver tasks/todo.md.

## 2026-11-28 - Tarea 15 de la migración terminada
- What: sin exclusiones temporales de ESLint, Prettier y knip; autocorrección y errores resueltos; check:all, Chromium, Safari y capturas en verde.
- Why: cerrar el salto 2b. La autocorrección rompía espacios en pantalla y el orden de carga de los estilos, por eso hay dos reglas desactivadas.
- Next: PR del salto 2b y revisión manual.
