# Trampas conocidas

- La app se monta solo en cliente: al volver de `page.goto` puede no haber contenido.
  `expectFullScreen` espera a que termine la carga antes de capturar.
- Next añade un anunciador de rutas con `role="alert"`. En los tests de navegador se usa `alerta(page)`
  de `e2e/helpers.ts`.
- WebKit aplica `upgrade-insecure-requests` también a `http://localhost`. La política de seguridad
  solo la envía en peticiones HTTPS.
- Las capturas de referencia son de Linux y se comparan en la imagen Docker de Playwright (ver README).
- Los datos de ejemplo viven en memoria: recargar la página los reinicia, así que los tests que
  necesitan conservarlos navegan con `abrir(page, ruta)` de `e2e/helpers.ts`.
- Next reescribe `history.state` en cada navegación. Lo que deba quedar en una entrada se guarda desde
  la pantalla de destino (`entryState`), y los parámetros de la URL se cambian con `history`, que no
  pide la página al servidor.
- El orden de los imports decide el orden de carga de los CSS Modules y, con dos reglas de la misma
  especificidad, cuál gana. Por eso `perfectionist/sort-imports` está desactivada; los tests de flujo
  no detectan estos cambios, las capturas sí.
- La autocorrección de `style/jsx-one-expression-per-line` borraba el espacio entre un texto y una
  expresión ("Top5 %"). Está desactivada.
- Tras navegar en cliente, Next deja un instante la pestaña sin título: antes de pasar axe, esperar
  con `toHaveTitle`.
