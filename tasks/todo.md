# Migración a `project_template`

Detalle y criterios de aceptación en [`plan.md`](plan.md).

## Salto 1 cerrado el 2026-11-27

El PR #13 está fusionado en `main` con los cuatro trabajos de la CI en verde. Sigue el salto 2a.

Los dos commits con código pasan tipos, tests unitarios y build cada uno por separado.

| Comprobación | Resultado |
|--------------|-----------|
| Tipos y build | Verdes |
| Unitarios de la app | 181 pasan |
| Flujos en Chromium | 514 pasan, 124 omitidos |
| Flujos en WebKit | 512 pasan, 126 omitidos |
| Capturas en Linux (Docker) | 74 pasan, sin regenerar |
| `check:all` | Verde (2026-11-27) |
| Tests de herramientas | 245 pasan |

Los flujos se pasaron en Linux nativo (arm64) y las capturas en la arquitectura de la CI (amd64
emulado). Los flujos emulados en un Mac agotan los tiempos de espera: no sirven como señal.

### Para retomar

1. ~~Arreglar las 4 capturas~~ **Resuelto el 2026-11-27**: `expectFullScreen` medía la altura antes de
   que la app se montara; ahora espera un elemento dentro de `#root`.
2. ~~Decidir la configuración de agentes~~ **Resuelto el 2026-11-27: recortada, solo Claude.**
   `.claude/settings.json` mantiene las reglas `deny` y los hooks, sin lista `permissions.allow`
   (así `bun sync` no vuelve a añadir permisos) y sin activar servidores MCP; `.mcp.json` declara solo
   `context7`. `agents:compat:check` y `repo:check` en verde. Dejar `harnesses:` vacío no era una
   opción: se detecta por archivos y `CLAUDE.md` existe.
3. ~~Hacer los commits~~ **Hecho el 2026-11-27**, con los hooks `pre-commit` y `commit-msg` activos.
   `pre-commit` rechazaba commits cuyos scripts estaban todos ignorados por `oxlint`; corregido en
   `lint-staged` con `--no-error-on-unmatched-pattern`.
4. ~~Punto de control A~~ **Revisado el 2026-11-27**: las observaciones son de diseño y ya existían antes
   de migrar. Quedan en "Diseño pendiente de revisar" de [`docs/producto.md`](../docs/producto.md).
5. ~~Tarea 6 (CI)~~ **Hecho el 2026-11-27**.

Los hooks de git de la plantilla ya están activos en esta copia (`core.hooksPath=.husky/_`).

## Antes de empezar
- [x] Plan revisado
- [x] Aprobados los dos cambios en los tests (localizador de alertas y espera de carga)

## Salto 1: Bun y Next
- [x] 1. Traer la base de la plantilla (sin la configuración de agentes)
- [x] 2. Montar la app en Next
- [x] 3. Tipos y tests unitarios
- [x] 4. Tests de navegador
- [x] Punto de control A: la app funciona igual
- [x] 5. Comprobaciones del repositorio
- [x] 6. CI
- [x] 7. Documentación y contexto
- [x] Punto de control B: PR del salto 1

## Salto 2a: rutas
- [x] 8. Estado de navegación fuera de React Router
- [x] 9. Adaptador de navegación
- [x] 10. Rutas de Next
- [x] 11. Retirar React Router
- [x] Punto de control C: PR del salto 2a

## Salto 2b: capas

### Para retomar (cierre del 2026-11-27)

Rama `migracion/salto-2b`, sin subir. Las tareas 12 a 15 están terminadas.

1. ~~Comprobar WebKit~~ **Resuelto el 2026-11-28**: los 5 tiempos agotados del cierre se debían a la
   máquina cargada.
2. ~~Commit de la limpieza~~ **Hecho el 2026-11-28**.
3. ~~Tarea 15~~ **Hecha el 2026-11-28**: sin exclusiones temporales y con dos reglas de estilo
   desactivadas (ver las trampas de `escuadra-context`). En verde `lint:check`, `check:all`, Chromium
   (692), Safari (690) y las 74 capturas.
4. PR del salto 2b.

- [x] 12. Mapa de capas: [`mapa-capas.md`](mapa-capas.md), aprobado el 2026-11-27
- [x] 13. Mover lo compartido
- [x] 14. Mover las pantallas
- [x] 15. Formato y comprobaciones completas
- [ ] Punto de control D: migración terminada

## Después del salto 1
- [x] Diseño, prioridad alta: desplegables, interruptores y texto de ejemplo (`fix/diseno-controles`)
- [ ] Diseño, resto: lista en "Diseño pendiente de revisar" de `docs/producto.md`
