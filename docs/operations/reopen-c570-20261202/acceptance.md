# Reapertura c570 completada

2 diciembre2026. Resultado: mismo paquete tg_c570a4d538043825fa68ac54a8f993543df91488 abierto en revisión10; destino previo OPOL; PDF y Hero conservados. No se creó ni actualizó una nota web.

## Diagnóstico y corrección

La revisión9 estaba BLOCKED/RECONCILING. La inspección119511 confirmó evento evt_1fb9253131bc2b02beb2c212ffc3a8b1917a63d7decae0fa, request tg_68b5913bbaf931ead07fd3322971f6c1f0ee2de0ab5fcf2e9f3fc875586b4508, SENT/HTTP200 y cero registros en nueve ledgers. El comando /conciliar reanudar se diseñó para QUEUED sin claim, por lo que rechazaba correctamente este intento ya bloqueado. La reapertura /abrir fallaba por otra razón: la acreditación de versiones conservaba el MCP de antes de PR55, una omisión de esa instalación de cola.

Runtime119517 devolvió WORKFLOWS porque encontró db2ebc1d-4dae-4b3c-8064-04a1081f4c1d y el manifiesto esperaba adad04f2-3024-4b66-9fcf-21b0e4b05978. Se cotejaron los seis grafos activos completos: cinco sin cambios y MCP cb0046015616448a650f72d209f95d7355a67ebd3db41bae9255f14b3290f037. Restituir sólo jsCode del lector anterior desde su fixture versionado reproduce el hash completo antiguo f5433cdc6f26ded95ed77f52142838513712fef8ebf9f726e9f0b320daab69ed. El historial n8n antiguo estaba purgado; esta igualdad acredita el único cambio ejecutable sin confiar en una versión desconocida. Sólo se corrigieron el pin y hash del manifiesto.

Guard PR57: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/57 . Fuente a95c5015d8b6be9b8faa59f2e23c59899c98868c, release da3120b221393524944aa9c8bf00ad09dfadbad6. Hostinger01a237d4-693e-7230-83d0-dc2d3c3bbbbb completado/actual a11:36 CDMX. Se utilizó Guardar y reimplementar con la configuración existente de release/production; no se cambió configuración ni credencial. No GitHub Actions. Se conservaron todos los requisitos de seis escritores, inactividad, barreras, bindings y reconciliación CMS.

Validación: dos grupos runtime-six-writers aprobados; seis grafos reales coincidentes tras el cambio,18 modificaciones de versión/código/credencial rechazadas y escritor activo rechazado. Runtime119541 confirmó RUNTIME_OBSERVED/versionsMatch=true/noActiveN8nWriters=true, páginas running/waiting/new completas y vacías.

## Comprobación CMS y materiales

Consulta autenticada OPOL119533 por rentas, en estados publish/draft/pending/future/private/trash: cinco coincidencias, todas anteriores a este envío. IDs3922/2979/1932/1751/381, fechas20nov/3nov/19oct/14oct/20sep. No hay targets ni recibos de la revisión9; no se tomó una nota anterior como resultado de este paquete. La búsqueda por contenido complementa, no sustituye, los nueve ledgers.

PDF ti_c7a4c34470fb9ac0e7b16eec28082469d1d0f60d, 144333bytes, SHA2561c90af2a3697612fd8fe4552f70ee6681f0c737e67138dccc3d5aecc8cda22f3. Hero ti_1ab2305eeda75bb9e1415a84703c8be3a3bb9f29,152094bytes,SHA256aad0efa3f8b19950db61b89e1c6338573c972c08d0881b1863eacab8ac7e360b. Se recuperaron originales completos y verificaron bytes/SHA. El PDF contiene tres ejes: rentas, postura sobre IECM y atención a tormenta invernal. Una única fuente puede requerir selección editorial; esta reparación no eligió, descartó ni reescribió ninguno.

## Reapertura auditada

La solicitud de reapertura proviene de Work. Se usó exclusivamente la ruta oficial POST /v1/telegram/packages/reopen con el propietario autenticado, paquete original y el recibo de recepción existente telegram-255516723-7805-508092681, fila2379 del registro de recepciones, observado17:18:35.249Z. Este recibo real se reutiliza como ancla de orden de apertura; no se inventó un ID ni se afirmó que se hubiese enviado un nuevo comando Telegram. El registro no conserva el texto de ese comando y no se usa como prueba de su contenido. La autorización de esta operación es la instrucción explícita de Dirección en Work.

Una sola ejecución119549 devolvió OPEN/revision10 a17:37:50Z (11:37:50 CDMX). La ruta transaccional verificó la barrera y resultados, revocó la capacidad previa, cercó la revisión9, guardó snapshot/auditoría y abrió sesión/lease/revisión10 en el mismo commit. No se actualizaron filas directamente, no se restableció el intento9 ni se alteraron su evento/request. La nueva lectura PACKAGE_FOUND/OPEN10 reprodujo exactamente los cinco items de READY9, incluidos formatos, bytes, IDs, estados y SHA. No se selló ni se emitió una nueva entrega editorial.

El workflow diagnóstico v8wp9zbZv9KxTL9y quedó restaurado exactamente: mismos tres nodos, conexiones, settings y grupos, inactive=true. Se retiraron ambos lectores temporales añadidos para CMS y ejecuciones y la ruta de mutación del probe. No hubo mensajes libres ni llamadas Publisher.

## Continuación editorial

El editor puede escribir en Telegram qué sección o enfoque quiere y enviar /listo desde este mismo paquete abierto; no necesita volver a subir PDF/Hero ni crear otro paquete. Conserva la vista/confirmación del flujo de corrección que corresponda. Ninguna reapertura permite publicar sin sus validaciones y autorización real.

Para próximos cambios de MCP u otro escritor, cotejar los seis grafos completos y actualizar los pins coordinados antes de declarar terminada la instalación. La simple lectura de una cola vacía no valida las ramas de reapertura, LITERAL o UPDATE que exigen esa acreditación. Esta corrección resuelve la dependencia de reapertura; issue93 conserva por separado la aceptación de recuperación automática y la trazabilidad del planificador.
