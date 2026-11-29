# Issue34 — aceptación, 29 de noviembre de 2026

Estado: implementado, desplegado y comprobado. Guard PR38 (`2236f12f178013d4131b876ec38ff3d74d106f09`) y Engine PR78 (`3fb0faa4434b9c5a4a801e01cb3eac3163c6376f`). Guard productivo final `8ebed2c653e95cac671972000f18121c34309ccf` incorpora además el diagnóstico de solo lectura de PR40. Despliegue por la integración Git de Hostinger con release/production, sin GitHub Actions.

## Comportamiento

Conserva negritas, itálicas y combinaciones verificadas procedentes de entidades nativas de Telegram y de sintaxis explícita de WhatsApp: `*negrita*`, `_itálica_`, `*_ambas_*` y `_*ambas*_`. Unicode/offsets UTF-16 y solapamientos se normalizan sin cambiar el contenido ni su orden. Marcas ambiguas, incompletas, código, escapes, URLs, correos y guiones bajos dentro de palabras se conservan literalmente; HTML de fuente se escapa.

El original y su SHA permanecen intactos. El registro de formato se guarda en la misma transacción que reserva el material, se incorpora a su huella, inventario y revisión y se verifica al leer, generar vista y compilar. Repetir con formato distinto produce conflicto; un registro requerido ausente o alterado bloquea. Los materiales históricos sin registro mantienen su contrato anterior: no se inventan entidades retroactivamente.

El cuerpo HTML/Gutenberg usa strong/em. El compilador LITERAL existente sigue fijado: compara texto visible exacto y exige énfasis exacto antes de emitir prueba y después de leer CMS. Títulos, SEO, subtítulos y extractos siguen siendo campos planos bajo el contrato vigente; no se afirma énfasis HTML en esos metadatos. La vista mecánica muestra conteos y ejemplos identificados de fragmentos (declara muestra si hay más), conserva todo el original escapado y liga el registro completo a la confirmación. PREVIEW_UPDATE conserva publicationAuthorized=false; READY_UPDATE usa el contenido exacto autorizado.

Guía: [TELEGRAM_TEXT_FORMAT_V1](../../TELEGRAM_TEXT_FORMAT_V1.md). Helpers de Guard/Engine idénticos: telegram-text-format, telegram-text-format-proof y telegram-formatted-literal. El viejo Guard PR6 se cerró sin integrar y quedó sustituido por PR38.

## Pruebas y límites de evidencia

- 32 comprobaciones puras; compatibilidad con el compilador LITERAL fijado y el contrato histórico; vista, hash y rechazo de pérdida de estilo.
- 11 grupos MariaDB aislada: ocho replays concurrentes, conflicto al cambiar estilo, SHA original intacto, ausencia de registro rechazada y rollback atómico ante fallo al insertar formato. Regresión histórica LITERAL y doce grupos de archivos de20MB aprobados.
- 24 idas y vueltas REST en **una instancia WordPress7.1.5/PHP8.4.27 aislada**, seis casos por los cuatro nombres de payload de medios. Usuario author sin unfiltered_html, comprobación de contenido raw/edit/rendered y strong/em. Esto no equivale a escribir en cuatro CMS productivos.
- n8n108830: seis comprobaciones puras reales en Code, cero mensajes externos/eventos/escrituras CMS. npm test: sintaxis de140 módulos; regresión de vista/defaultv4 aprobada.
- Producción108847: STORAGE_READY, textFormatRead=true, política telegram-whatsapp-v1, **cero registros nuevos de formato**, lector PDF disponible,20,000,000 bytes/LONGBLOB/packet1GiB. No se fabricó un material Telegram para aumentar ese contador.
- Lectura autenticada histórica de Ian: revisión23,11 materiales, cero registros de formato y resultado completado, sin reprocesar. El post10590 del incidente histórico permanece intacto.
- Producción108893: STATUS_SERVICE_READY y seis escritores exactos verificados inactivos; operationCount=0. Producción108895: una suscripción READY vigente,408SENT, missingDeliveries=0.
- Receptor activo b4659aef-0c5d-4b86-a273-4ea2209b3a2a (78 nodos); MCP b55ac9eb-e450-499d-bc67-e3ad6a70afc4 (214 nodos). Motor único habilitado,67,365 caracteres; las65,007 instrucciones previas siguen íntegras. Utilidad41k restaurada a sus dos nodos originales e inactiva.

No se afirma una recepción/publicación real nueva con formato después del despliegue: la aceptación combina lectura productiva de capacidades y continuidad con pruebas de escritura aisladas. No se cambiaron notas, paquetes, intentos ni identidades históricas.

## Continuidad de vistas previas

La lectura108889 detectó que OPMX_PREVIEW_SUBSCRIPTION_ID aún señalaba una suscripción STOPPED desde el22/11; contar solamente una suscripción ACTIVE habría ocultado este fallo. PR40 añadió diagnóstico de solo lectura del identificador exacto y del estado global de trabajos.

Se actualizó **solo ese valor** en Hostinger al identificador de la única suscripción vigente del mismo propietario autorizado y Motor existente. No se creó Motor/suscripción ni se amplió el destinatario; se conserva la comprobación exacta. n8n108892,29/11 a10:24:17UTC (04:24CDMX), confirmó configuredActive=true, una suscripción activa hasta30/11 a10:08:07UTC, tres trabajos DISPATCHED y cero solicitudes actuales inciertas. No se recuperaron ni generaron trabajos.

[Comprobación operativa del vínculo](../preview-subscription-binding-20261129/acceptance.md). [Datos de aceptación](acceptance.json).
