---
description: Inicia la integración asesorada de SmartApps Público para Android en terminales Point Smart.
argument-hint: "[country=<site-id>] [smartapp-kind=main|mini] [smartapp-ownership=own|third-party]"
license: Apache-2.0
copyright: "Copyright (c) 2026 Mercado Pago (MercadoLibre S.R.L.)"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, AskUserQuestion, WebFetch]
---

# /mercadopago:smartapp-public-agentic

Inicia el asesor Android con `product=smartapps`. Usa `$ARGUMENTS` para
las opciones del flujo. El producto de esta invocación es siempre SmartApps.

Lee `${CLAUDE_PLUGIN_ROOT}/skills/mp-integrate/SKILL.md` con `Read`, aplica LOCK 13 y
sigue `${CLAUDE_PLUGIN_ROOT}/skills/mp-integrate/references/guides/smartapps.md` hasta
entregar el resultado. Reutiliza las decisiones confirmadas y pregunta por
las que falten en el idioma de la conversación. Si el archivo del plugin
no está disponible, indica cómo recargarlo con `/reload-plugins`.
