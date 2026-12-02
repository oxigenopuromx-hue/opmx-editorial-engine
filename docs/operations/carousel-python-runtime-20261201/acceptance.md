# Carrusel: compatibilidad Python y recuperación administrativa

Fecha operativa: 1 diciembre 2026. Caso: tg_7f09542614c39230dafb56bcfea06baf02df8d76, revisión 9; job car_aad7deeabaee279aa2b9f16c02122dd273ced69e0c09b91c.

## Diagnóstico acreditado

El Motor b5cf8f48-bad0-8329-8c4c-ac6412e11102 terminó RENDERER_UNAVAILABLE porque sus instrucciones exigían Python 3.12.14 y el entorno tenía 3.12.16. El guard aprobado en Carousel Engine 7802bce8d3badaf1ebb4c42241cbd516108a266f exige familia 3.12, ruta fija, dependencias exactas y aislamiento; ENVIRONMENT_LOCK registra 3.12.14 como observación, no como lock histórico. No se modifica Engine, su commit, renderer, fuentes ni guard.

## Corrección

carousel-runtime-check.py verifica el hash del guard antes de importarlo, la ruta Python y dependencias exactas, los ocho PNG históricos originales; ejecuta el guard y compara RGBA exacto en las ocho referencias. Sólo CAROUSEL_RUNTIME_VERIFIED permite continuar con ese motor. Se ejecuta antes de reclamar el job y no concede permisos de escritura. Falla ante guard alterado, referencias ausentes, dependencia incompatible, aislamiento inválido o diferencia visual.

El endpoint Guard autenticado POST /v1/telegram/carousel/recover añade recuperación administrativa excepcional para FAILED / RENDERER_UNAVAILABLE sin ZIP ni entrega. No forma parte del catálogo MCP ordinario. Exige administrador configurado, hash exacto del contexto, operación única, referencia de autorización del usuario y atestación workerCompleted=true ligada al UUID de ejecución. **La terminación del trabajador debe comprobarla el operador en el registro auténtico del Motor; el endpoint no consulta ese servicio y la bandera sola no acredita su estado.**

Dentro de una transacción con bloqueo de cuota/job se vuelve a comprobar el archivo original, recibo y blobs. Se guarda una auditoría durable única por job antes de FAILED→QUEUED. Mantiene job, evento, paquete, revisión, request_id, manifiesto, Engine y contexto. No emite eventos, no escribe CMS ni envía mensajes. Se continúa manualmente con iniciar una sola vez y entrega nativa una sola vez. La misma operación es idempotente y nunca devuelve RUNNING o DELIVERED a QUEUED; otra recuperación se rechaza. No se instala un consumidor nuevo.

Campos de recuperación: owner, chat, jobId, expectedContextHash, operationId (32hex), workerRunId (UUID), workerCompleted=true, authorizationRef (WORK_USER_REQUEST_...). Guard conserva referencia/run/hash/IDs anteriores; no guardar capacidades, credenciales ni archivos originales en documentación.

## Validación realizada

- Python 3.12.16, Playwright 1.62.0, pypdf 6.21.4, Pillow 13.0.0: guard original y equivalencia histórica RGBA 8/8.
- Suite Engine: 60 casos pasaron en la ejecución inicial; siete fallaron por apuntar OPMX_QA_FIXTURE a JSON en lugar de directorio y pasaron 7/7 al corregir esa entrada. No se alteró código del motor.
- MariaDB aislado 11.8.9: 32 grupos aprobados, ocho recuperaciones concurrentes, IDs preservados, cero eventos y cero escrituras CMS; cobertura de replay, autorización, artefactos, otros fallos, cambio de contexto/archivo/blobs e inicio único.
- Sintaxis Node de los tres módulos modificados aprobada.
- Ensayo editorial offline: tres láminas, Layout Guard aprobado y sin advertencias editoriales. Crédito fotográfico no aportado queda registrado sin inventar autoría. Este ensayo no acredita entrega.

## Activación y aceptación

Integrar en release/production mediante PR, desplegar Hostinger sin Actions y conservar mysql2 3.26.0. Actualizar sólo el párrafo de runtime y pin del adapter de la única suscripción Motor, preservando sus tres eventos y todas las instrucciones de notas. Verificar lectura posterior del prompt. Luego comprobar job/ejecución, recuperar una sola vez y entregar ZIP nativo. Únicamente CAROUSEL_DELIVERED con telegramMessageId acredita entrega. Registrar aceptación real y hashes después; no afirmar entrega por un ensayo.

No repetir Publisher: la nota ya tiene OPURO 11507 / OPOL 4353. El siguiente paquete tg_748070bd95b34025c405d8b0670ed00adfbdd2d0 se investiga sólo después de acreditar entrega de este carrusel, según orden del usuario.

## Aceptación real en Telegram

PR Guard #54 integrado: 9293b9c6edbb8e962f73f0c0cb5daa57b535e4c0; fuente de helper/adapter fijada 54b2f3bdece2f3ca7f5599ce4cf313a4e7de80b3. Hostinger muestra despliegue actual completado 1 diciembre 18:04:49 CDMX. Motor habilitado, prompt leído posteriormente y coincidente, tres triggers preservados.

Recuperación única auditada e917a8b6fd504b3e923024de4958ae16 en ejecución diagnóstica 116897: CAROUSEL_QUEUED / recovered=true; luego inicio nativo claimed=true. Contexto SHA256 984ba3452b81c811f83fc925704c24f9eae00dc1ccef16eecb09aa9afbf26c9c; job/archivo/IDs originales preservados. Diagnóstico temporal restaurado exactamente e inactivo, verificado.

Render final con guard original Python 3.12.16: tres láminas inspeccionadas completas; Layout Guard sin incidencias; advertencias_editoriales=[]; crédito de la fotografía no proporcionado registrado. ZIP íntegro, PDF tres páginas y diez copys con enlace público comprobado. CAROUSEL_DELIVERED con telegramMessageId=7699. ZIP SHA256 67d5c701a8e8d36c25082f128def918338f64fc348f14f01a417c44cb254b83d. Sigue pendiente_revision_humana para publicación en redes. No hubo llamada Publisher ni modificación de OPURO11507 / OPOL4353.
