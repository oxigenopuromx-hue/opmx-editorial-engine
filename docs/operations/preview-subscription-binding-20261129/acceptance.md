# Vínculo exacto de la suscripción de vista previa

Corte29/11/2026,04:24CDMX. Hallazgo y reparación operativa de configuración; no es una orden editorial.

n8n108889 confirmó que el valor configurado `sub_c937f5bcf49763c3634ea596c87802769f1b0c7fce13ca36` estaba STOPPED desde22/11/2026, con expiración13:06:00.214UTC. La única suscripción de preview vigente era `sub_132a40913c494de3905f183b0f44d830e43a3439faaf796b`, del mismo propietario autorizado del Motor existente; su hash coincidió con la identidad autenticada ya configurada. No se atribuye este estado antiguo a las pausas de esta intervención.

Se guardó únicamente OPMX_PREVIEW_SUBSCRIPTION_ID en Hostinger. No se tocaron secretos, roles, destinatarios ni integración Git/release/production. Guard cargó el valor y n8n108892 confirmó configuredSubscription exacta y configuredActive=true; ACTIVE hasta30/11/2026,10:08:07.356UTC. Tres trabajos DISPATCHED antes y después, cero solicitudes actuales inciertas, cero eventos/solicitudes creados o reprocesados. READY108895: una suscripción vigente,408SENT y cero entregas ausentes. Salud108893: seis escritores verificados inactivos.

## Comprobación obligatoria en mantenimiento

Después de actualizar, pausar o reanudar Automations, comprobar tanto la suscripción READY como **la coincidencia exacta del pin de preview con la suscripción vigente**. Un total ACTIVE=1 no demuestra que el pin esté autorizado/vigente. Consultar POST autenticado /v1/telegram/previews/diagnostic, sin crear eventos: configuredActive, configuredState, activePreviewSubscriptions, generationStates y currentUncertainRequests.

Si se renovó el identificador, verificar primero que sea el mismo propietario y Motor autorizado; actualizar explícitamente la variable Hostinger y volver a consultar. No seleccionar automáticamente cualquier ACTIVE, no crear otra automatización/suscripción y no relanzar trabajos inciertos para comprobarlo. No actualizar/pausar otra vez el Motor después de fijar el valor sin repetir esta verificación. La expiración es un dato del corte y debe volver a verificarse, no una garantía futura.

El diagnóstico está en Guard PR40, commit8ebed2c653e95cac671972000f18121c34309ccf; es de solo lectura y no modifica los controles de publicación.
