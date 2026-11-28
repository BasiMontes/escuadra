# Código y pantallas

## Organización

Cuatro capas, y cada una solo importa de las de debajo (ver `tasks/mapa-capas.md`): `src/app`,
`src/features`, `src/adapters` y `src/platform`. Entre capas se importa con `@platform/*`,
`@adapters/*` y `@features/*`; de un bloque solo se importa su puerta (`@features/<bloque>`), y un
bloque nuevo se anota con `bun run guard:manifest`.

- `src/app/`: una ruta por pantalla, que solo reexporta el componente. `providers.tsx` pinta la app
  únicamente en el navegador y mantiene los datos de ejemplo entre rutas; los layouts de `onboarding`
  y `crear` conservan sus borradores.
- `src/platform/navigation/`: `router.ts`, la única puerta a la navegación de las pantallas (`Link`,
  `useNavigate`, `useLocation`…), con los componentes en `components.tsx` y los hooks en `hooks.ts`;
  no importar `next/navigation` desde una pantalla. `entryState.ts`: datos que una pantalla deja a la
  siguiente (resultado, aviso de perfil).
- `src/platform/design/`: Button, Card, Tag y DifficultyTag, TextField, TextArea y SelectField,
  Controls (Toggle, RadioDot, CheckSquare, ProgressBar, StepBar, IconBox), Logo (`border`, `shadow`).
  `styles/tokens.css`: colores, bordes, sombras y patrón. Nunca valores sueltos en componentes.
- `src/platform/layouts/AppShell.tsx`: pantallas con sesión (cabecera y barra inferior en móvil; barra
  lateral y cabecera con racha y pistas desde 1024 px). Props `tab`, `title`, `mobileBg`
  (`yellow`, `game`, `white`). Con `parent` muestra la flecha de volver: vuelve a la pantalla anterior
  y, si se entró directamente, sube a `parent`. La llevan las pantallas que no son pestaña, salvo la
  de juego.
- `src/features/onboarding/OnboardingShell.tsx`: pantallas sin navegación (patrón de fondo, botón volver, barra
  de pasos) y `StickyAction` para el botón principal fijo abajo en móvil.
- `src/platform/domain/`: `types.ts`, contrato `repository.ts`, `game.ts` (reglas de juego) y
  `validation.ts` (usuario, email y contraseña de 8 caracteres, un número y un carácter especial).
- `src/platform/data/`: `hooks.ts` (`useRepository`, `useLoad`) y cierre de sesión.
- `src/adapters/mock/`: `mockRepository.ts` y `mock.ts`, los datos de ejemplo.
- `src/features/datos/`: `DataProvider`, el único sitio que elige de dónde vienen los datos.

## Pantallas

| Bloque | Rutas | Carpeta |
|--------|-------|---------|
| Onboarding | Splash, registro, entrar, recuperar, competiciones, configuración y resumen | `features/onboarding` |
| Juego | `/retos/:id/intro`, `/retos/:id/jugar`, `/retos/:id/resultado` | `features/juego` |
| Retos | `/retos` (filtro `?liga=`), `/retos/:id`, `/retos/en-curso` | `features/retos` |
| Crear reto | `/crear/1` a `/crear/4`; la "Descripción" del paso 1 es la pregunta y el borrador vive mientras se está en `/crear` | `features/crear` |
| Perfil | Perfil, editar y logros; el aviso de logro se abre con `/perfil/logros?nuevo=<código>` y nada lo lanza solo | `features/perfil` |
| Ranking | `/ranking` | `features/ranking` |
| Ajustes | Ajustes y sus pantallas, y el panel de avisos de la campana | `features/ajustes` |
| Públicas | Home, catálogo `/componentes`, landing `/bienvenida`, legales y 404 | `features/inicio`, `features/catalogo`, `features/landing` y `platform/layouts` |

Fuera del diseño:

- Preferencias de juego (`/ajustes/juego`), con selectores compartidos con el registro
  (`platform/design/GamePickers.tsx`). Cambiar el límite de pistas no devuelve las usadas en el día
  (`hintsBalance`).
- Mis retos (`/perfil/retos`), con el estado de revisión y el motivo del rechazo; desde ella se llega a
  En curso.
- Contraseña nueva (`/nueva-contrasena`), destino del enlace del correo.
