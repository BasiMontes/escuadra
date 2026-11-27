# Mapa de capas del salto 2b

Tarea 12 de [`plan.md`](plan.md). **Aprobado el 2026-11-27.**
Reglas: `.agents/skills/agentic-dev-core/references/guard-architecture.md`.

## La idea

Cada capa solo puede importar de las que tiene debajo.

| Capa | Carpeta | Qué lleva en Escuadra |
|---|---|---|
| 4. Rutas | `src/app/` | Las rutas de Next. Solo componen pantallas |
| 3. Funciones | `src/features/<nombre>/` | Una carpeta por bloque de pantallas, con `index.ts` como única puerta |
| 2. Adaptadores | `src/adapters/mock/` | Los datos de ejemplo. Aquí irá después Supabase |
| 1. Base | `src/platform/` | Lo que comparten dos o más bloques: reglas, diseño, navegación y marco de pantalla |

Comprobado contra el código: con este reparto, ninguno de los 380 imports entre archivos sube de capa
ni cruza de un bloque a otro.

## Dónde va cada archivo

A la izquierda, el destino; a la derecha, los archivos que salen de `src/spa/`.

| Destino | Archivos |
|---|---|
| `src/platform/domain/` | `data/repository.ts`, `data/types.ts`, `lib/game.test.ts`, `lib/game.ts`, `lib/labels.ts`, `lib/validation.test.ts`, `lib/validation.ts` |
| `src/platform/data/` | `data/context.ts`, `data/hooks.ts`, `data/useSignOut.ts` |
| `src/platform/navigation/` | `lib/entryState.test.ts`, `lib/entryState.ts`, `router.tsx` |
| `src/platform/design/` | `components/BackButton.module.css`, `components/BackButton.tsx`, `components/BallIcon.tsx`, `components/BlockTitle.module.css`, `components/BlockTitle.tsx`, `components/Button.module.css`, `components/Button.tsx`, `components/Card.module.css`, `components/Card.tsx`, `components/Controls.module.css`, `components/Controls.tsx`, `components/Field.module.css`, `components/Field.tsx`, `components/GamePickers.module.css`, `components/GamePickers.tsx`, `components/Logo.module.css`, `components/Logo.tsx`, `components/PasswordRules.module.css`, `components/PasswordRules.tsx`, `components/States.module.css`, `components/States.tsx`, `components/Tag.module.css`, `components/Tag.tsx`, `components/cx.ts` |
| `src/platform/design/styles/` | `styles/global.css`, `styles/tokens.css` |
| `src/platform/layouts/` | `layouts/AppShell.module.css`, `layouts/AppShell.tsx`, `layouts/NotificationsMenu.module.css`, `layouts/NotificationsMenu.tsx`, `screens/NoEncontrada.tsx` |
| `src/adapters/mock/` | `data/mock.ts`, `data/mockRepository.test.ts`, `data/mockRepository.ts` |
| `src/features/ajustes/` | `components/ConfirmDialog.module.css`, `components/ConfirmDialog.tsx`, `lib/pdf.test.ts`, `lib/pdf.ts`, `screens/ajustes/Ajustes.module.css`, `screens/ajustes/Ajustes.tsx`, `screens/ajustes/Contrasena.module.css`, `screens/ajustes/Contrasena.tsx`, `screens/ajustes/DeleteAccountDialog.tsx`, `screens/ajustes/Notificaciones.module.css`, `screens/ajustes/Notificaciones.tsx`, `screens/ajustes/Preferencias.module.css`, `screens/ajustes/Preferencias.tsx`, `screens/ajustes/Privacidad.module.css`, `screens/ajustes/Privacidad.tsx`, `screens/ajustes/Soporte.module.css`, `screens/ajustes/Soporte.tsx`, `screens/ajustes/faq.ts` |
| `src/features/catalogo/` | `screens/Componentes.module.css`, `screens/Componentes.tsx` |
| `src/features/crear/` | `screens/crear/CrearContext.tsx`, `screens/crear/CrearLayout.module.css`, `screens/crear/CrearLayout.tsx`, `screens/crear/PasoInformacion.module.css`, `screens/crear/PasoInformacion.tsx`, `screens/crear/PasoNivel.module.css`, `screens/crear/PasoNivel.tsx`, `screens/crear/PasoPistas.module.css`, `screens/crear/PasoPistas.tsx`, `screens/crear/PasoPublicado.module.css`, `screens/crear/PasoPublicado.tsx`, `screens/crear/crearState.ts`, `screens/crear/focusFirstError.ts` |
| `src/features/datos/` | `data/DataProvider.tsx` |
| `src/features/inicio/` | `screens/Home.module.css`, `screens/Home.tsx` |
| `src/features/juego/` | `screens/juego/HintsPanel.module.css`, `screens/juego/HintsPanel.tsx`, `screens/juego/RetoIntro.module.css`, `screens/juego/RetoIntro.tsx`, `screens/juego/RetoJugar.module.css`, `screens/juego/RetoJugar.tsx`, `screens/juego/RetoResultado.module.css`, `screens/juego/RetoResultado.tsx`, `screens/juego/resultState.ts`, `screens/juego/usePartida.ts` |
| `src/features/landing/` | `screens/landing/Bienvenida.module.css`, `screens/landing/Bienvenida.tsx`, `screens/landing/Legal.module.css`, `screens/landing/Legal.tsx`, `screens/landing/content.tsx` |
| `src/features/onboarding/` | `layouts/OnboardingShell.module.css`, `layouts/OnboardingShell.tsx`, `screens/onboarding/Auth.tsx`, `screens/onboarding/Onboarding.module.css`, `screens/onboarding/OnboardingContext.tsx`, `screens/onboarding/Splash.tsx`, `screens/onboarding/Steps.tsx`, `screens/onboarding/onboardingState.ts` |
| `src/features/perfil/` | `screens/perfil/EditarPerfil.module.css`, `screens/perfil/EditarPerfil.tsx`, `screens/perfil/LogroDesbloqueado.module.css`, `screens/perfil/LogroDesbloqueado.tsx`, `screens/perfil/Logros.module.css`, `screens/perfil/Logros.tsx`, `screens/perfil/MisRetos.module.css`, `screens/perfil/MisRetos.tsx`, `screens/perfil/Perfil.module.css`, `screens/perfil/Perfil.tsx`, `screens/perfil/achievementStyle.tsx` |
| `src/features/ranking/` | `components/Avatar.module.css`, `components/Avatar.tsx`, `screens/ranking/Ranking.module.css`, `screens/ranking/Ranking.tsx` |
| `src/features/retos/` | `screens/retos/EnCurso.module.css`, `screens/retos/EnCurso.tsx`, `screens/retos/RetoDetalle.module.css`, `screens/retos/RetoDetalle.tsx`, `screens/retos/RetosDelDia.module.css`, `screens/retos/RetosDelDia.tsx` |
| Se borra | `data/supabaseClient.ts` |

## Decisiones

| Decisión | Propuesta | Alternativa y su coste |
|---|---|---|
| Quién conecta las rutas con los datos | Una función pequeña, `features/datos`, con `DataProvider`. Las rutas no pueden importar adaptadores; al llegar Supabase solo cambia este punto | Saltarse la regla en `providers.tsx`: más corto, pero la comprobación automática deja de proteger |
| Contrato de datos y sus `hooks` | En la base (`platform/domain` y `platform/data`): solo conocen la interfaz, no de dónde vienen los datos | En una función: las demás tendrían que importarla y el marco de pantalla no podría estar en la base |
| Marco de pantalla (`AppShell`, avisos) | En la base: lo usan siete bloques | Función propia: añade una puerta sin separar nada |
| Nombres de carpeta | Los actuales en español (`retos`, `crear`, `ajustes`…); las capas en inglés, como la plantilla | Traducir todo: cambio grande sin ganancia |
| `supabaseClient.ts` | Borrarlo: nadie lo usa y la plantilla ya trae `platform/supabase` | Moverlo a adaptadores y mantener la excepción en `knip` |
| `components/` en `platform/design` | No usar `platform/ui`, que la plantilla excluye de ESLint | Ninguna razonable |

## Lo medido antes de mover

Medido en una copia del código, activando ESLint sobre `src/spa`:

| Medida | Resultado |
|---|---|
| Errores de estilo al activarlo | 2570 |
| Quedan tras la autocorrección | 20, en 10 archivos |
| Autocorrección | toca 81 archivos; tipos y tests unitarios siguen en verde |
| Archivos de más de 400 líneas | uno, `onboarding/Auth.tsx` (403): hay que partirlo |
| Funciones con más de 2 parámetros | ninguna |

Los 20 que quedan: promesas mal usadas (7), condicionales que pintan valores sueltos (4), `await`
innecesario (4), archivos que exportan componentes y otras cosas (4) y una dependencia de un efecto (1).

## Correcciones al plan

1. **Las exclusiones tienen que seguir a los archivos.** El plan las retira en la tarea 15, pero
   ESLint, Prettier y `knip` solo ignoran `src/spa/**`: al mover el primer archivo, el `commit`
   fallaría. La tarea 13 añadirá las rutas nuevas como excepciones temporales y la 15 las quitará.
   Así los commits de las tareas 13 y 14 son solo movimientos, fáciles de revisar.
2. **`Auth.tsx` se parte en la tarea 14**, una pantalla por archivo.
3. **La autocorrección va en su propio commit** en la tarea 15, y los 20 errores manuales en otro.

## Orden

| Paso | Qué | Comprobación |
|---|---|---|
| 13 | Base, adaptadores y `features/datos` | tipos, unitarios, flujos y capturas |
| 14 | Un commit por bloque, cada uno con su `index.ts` | tipos y las pruebas del bloque |
| 15 | Quitar excepciones, autocorregir y resolver lo manual | `check:all`, flujos y capturas |

## Riesgos

- **Estilos:** al importar un bloque por su `index.ts`, Next puede ordenar los estilos de otra forma.
  Las capturas, sin tolerancia, lo detectan.
- **Cambios en paralelo:** mientras dure el salto no conviene tocar pantallas en otra rama; incluye los
  PR de diseño pendientes.
