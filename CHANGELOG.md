# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- `/mercadopago:smartapp-public-agentic` opens the guided SmartApps Público Android
  integration directly.

### Changed

- The Commerce Agents plugin now discovers Python 3.11+ agent backends and
  generates composition-based Checkout Pro adapters instead of requiring the
  Anthropic `retail` example and its fixed paths.
- Non-Python projects now receive an explicit, documentation-only Orders API
  handoff rather than unsupported generated integration code.
- The Commerce Agents preview now scaffolds Checkout Pro via Orders API and
  hands its `checkout_url` to Anthropic's executor instead of creating a legacy
  preference.
- Commerce checkout confirmation now queries the Order by id and treats only
  `processed/accredited` as paid.

### Fixed

- The SmartApps wizard accepts all seven Mercado Libre Site IDs in `country`,
  such as `MLM` for Mexico. Equivalent ISO codes such as `MX` remain supported.
- Claude Code 2.1.295 or newer blocks tool calls when the Mercado Pago credential
  hook fails or times out.

## [4.3.3] - 2026-11-05

### Fixed

- El asesor de SmartApps usa la Release/tag 7.0.0 confirmada y sus APIs reales, en lugar del baseline 7.2.0 y ejemplos de 7.1+ de la rama pivote.
- Los enlaces del kit y las rutas de APK/AAR incluyen la versión; no se elige automáticamente una prerelease más alta o el contenido de `master`.
- El flujo Android evita instrucciones genéricas de servidor, npm y credenciales web, y no requiere autenticación MCP cuando el contrato local está verificado.
- La interacción y los diagnósticos siguen el idioma de la conversación; las capacidades se resuelven por site sin trasladar opciones de Brasil a Chile.
- El validador estático distingue `CLIENT_ID` y referencias externas inválidos de valores dinámicos pendientes de revisión; no declara haber comprobado el APK ni la unicidad en ejecución.

### Added

- Inspector opcional del AAR con SHA-256, manifiesto, API pública, comparación y referencias externas inferidas, sin modificar o ejecutar el SDK ni exigir sus fuentes.
- La guía de SmartApps V1 documenta Smart Sandbox 1.1.0, las dependencias de
  referencia del demo oficial, el tiempo de espera con reintento para la carga
  de medios y los hashes verificados del kit repuesto.
- El SDK de SmartApps permanece en 7.0.0. El validador rechaza declaraciones
  explícitas de otras versiones y llamadas incompatibles. La etiqueta 7.3.1
  de Smart Sandbox queda como referencia del simulador hasta que se confirme
  otra release oficial aplicable.
- El registro de la iteración documenta las mejoras pendientes de la V2.

## [4.3.2] - 2026-08-26

### Fixed

- `/mp-integrate` reads routed skills directly from `${CLAUDE_PLUGIN_ROOT}` instead of probing the plugin root through a Bash preflight.

## [4.3.1] - 2026-08-21

### Added

- Generic Checkout Pro and Checkout API CTA detection, resolution, and acceptance checks.
- Deterministic Checkout API checks for a separate payment screen, associated labels, interactive secure fields, and runtime public-key configuration.
- Checkout tooling regression tests in CI and the repository pre-commit hook.
- Deterministic integration contracts for Bricks, Point, QR,
  Subscriptions, Marketplace, Wallet Connect, SmartApps, and Payouts.
- Public `SECURITY.md`, privacy/data-flow documentation, issue and pull-request
  templates, and a single repository validation gate shared by CI and pre-commit.
- Credential-hook regression tests for Bash secret-file reads, `.env` variants,
  malformed input, project detection, and the explicit local override.

### Changed

- Checkout API always creates a separate payment screen and wires the resolved entry CTA to it.
- Checkout Pro always places a visible Mercado Pago payment button at the resolved CTA location.
- SDK installation and updates require authorization and target the official current stable release.
- Bundled plugin files are resolved through `${CLAUDE_PLUGIN_ROOT}` without scanning installation caches.
- Checkout Pro preference creation uses `/checkout/preferences` without a `/v1` prefix.
- Project prerequisites are detected per application stack; Git/Node/npm are no
  longer universal requirements and the wizard never installs OS packages.
- MCP tools are no longer pre-authorized in tracked project settings, and project
  MCP servers are not enabled globally.
- Public CI now uses Node 20, installs a pinned Claude Code validator, runs every
  deterministic product suite, validates the plugin strictly, and rejects
  catalog drift.
- Catalog generation is deterministic and read-only in CI; the workflow no
  longer commits directly to `main`.

### Fixed

- Public-key loading no longer relies on cache-prone HTML placeholder substitution.
- CardForm lifecycle controls remain present and enabled so secure fields stay responsive.
- CTA and label validators no longer accept unrelated destinations or unresolved accessible labels.
- Conflicting guidance about `TEST-` credentials and the WebFetch/MCP
  documentation hierarchy was consolidated.
- Public documentation and repository validation no longer contain
  maintainer-specific absolute paths or internal registry URLs.
- Hook commands now pass plugin paths as arguments, version state uses
  `${CLAUDE_PLUGIN_DATA}`, and credential scanning fails closed on malformed input.
