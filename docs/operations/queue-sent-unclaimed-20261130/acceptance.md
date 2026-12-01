# Incidente 93 — eventos aceptados sin inicio del Motor

30 de noviembre de 2026, hora de Ciudad de México. Estado: **diagnóstico confirmado; recuperación pendiente**.

## Alcance observado

| Paquete original | Revisión | Entrada QUEUED CDMX | Estado consultado |
|---|---:|---|---|
| tg_aec6b719a1c7967fc1912bb140552e6fd2820653 | 7 | 20:09:49 | READY; sin resultado Publisher |
| tg_d3d0fe9d2672fc6521a6374b46fa1679d1b47079 | 7 | 20:10:47 | READY; sin resultado Publisher |

Todos sus materiales están STORED: cuatro en el primero y cinco en el segundo. Los inventarios se conservaron. No se interpretó una demora como fallo ni como publicación.

Las consultas administrativas autenticadas de Guard (ejecuciones n8n 113934 y 113969) devolvieron CONCILIATION_OBSERVED / EXISTING_DELIVERY_PRESERVED. Ambos intentos seguían QUEUED, fence READY_TO_WRITE, con entrega SENT, un intento de transporte y último HTTP200 a una única suscripción vigente. No había filas de estos intentos en los nueve ledgers comprobados: solicitudes, targets, progreso de targets y medios, claims, submissions, recibos, claims UPDATE y entregas UPDATE. No se encontraron notas ni borradores registrados por estos intentos; esto no afirma ausencia de cualquier publicación ajena o histórica con contenido parecido.

El Motor único permanecía habilitado. La tabla de seguimiento registró terminación de otro paquete a20:23, inicio de uno posterior a20:24 y terminación a20:29:56. La ejecución de automatización 6de04660-a740-832e-a069-a2c67c38b33b terminó a20:30:11, con resultado de otro paquete. Una lectura posterior de los dos inventarios mantuvo READY7 y sin publisher_result. Esto descarta una caída general continua del Motor, pero no identifica la causa interna de la planificación de cada evento.

## Hallazgo y límites

El punto comprobado es el desfase entre **acuse del callback** y **claim efectivo del intento**. HTTP200/SENT acredita transporte, no ejecución editorial. No hay evidencia suficiente para afirmar pérdida, coalescencia o sólo espera de planificación. No atribuir este incidente al renderizador Carrusel ni a WordPress.

La recuperación administrativa actual restaura únicamente entregas ausentes. Si ya existe una entrega SENT, preserva su identidad y no ofrece un reenvío seguro. El worker de backlog tampoco vuelve a entregar automáticamente un SENT. No se borró ni cambió a PENDING ninguna entrega, no se reinició el Motor y no se simuló un evento.

El probe diagnóstico quedó restaurado al grafo original de tres nodos e inactivo; no se añadieron consumidores, suscripciones ni horarios. No se emitieron mensajes libres ni se llamó Publisher.

## Criterios para resolver

1. Identificar el destino de cada evento aceptado en la planificación del consumidor y acreditar su claim o un descarte explícito.
2. Para un evento aceptado que no llegue a ejecutarse, implementar una recuperación auditada del evento original: bloqueo del paquete, revisión/huellas originales, QUEUED sin token, ausencia de todos los efectos, mismo event_id/request_id y competencia segura frente a un consumidor tardío. Un HTTP200 no debe marcar editorialmente el trabajo como terminado.
3. Confirmar el resultado final de cada paquete antes de cerrar el incidente. No pedir al operador reenviar materiales o pulsar /listo otra vez.

Seguimiento: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/93

## Actualización posterior — el segundo evento sí arrancó

El seguimiento acreditó PROGRESS_START de `tg_d3d0fe9d2672fc6521a6374b46fa1679d1b47079` revisión7 a20:38:20 CDMX, PROGRESS_WRITING a20:40:28 y PROGRESS_IMAGE a20:41:23. Esto confirma atención efectiva del segundo evento unos27minutos después de QUEUED, sin reenvío ni intervención sobre su intento. No afirmar pérdida definitiva de ese evento. El primero todavía no tenía PROGRESS_START en ese corte. El resultado editorial final de ambos seguía pendiente.

La lectura de la automatización única registró otra ejecución en curso iniciada a20:43:48. El estado de automatización por sí solo no identifica qué paquete está trabajando. El incidente permanece abierto para confirmar ambos resultados y explicar la latencia entre acuse y claim, sin atribuir una causa interna no observada.

Confirmación del probe restaurado: nodos, conexiones, settings y grupos coinciden con el original; sigue inactivo.

## Segundo paquete — resultado final de Publisher confirmado

La consulta directa posterior devolvió WRITER_RESULT_CONFIRMED para `tg_d3d0fe9d2672fc6521a6374b46fa1679d1b47079`, revisión7, phase=PUBLISH, destinoOPURO, post11479 y slug `liga-mx-horarios-semifinales-apertura-2026`. Aviso Telegram: SENT. Request original: `tg_39115b810a476aec93e276933c8d362fb6f29b8b1ea91a4e8cb51dc57b510aa0`; receipt_hash: `9e955f960106babce5087565465ad326b1ef2b60bf26eb935301c135961fafb7`. historical=true y current_cms_state/public_visibility=NOT_CHECKED; no se construyó una URL ni se afirmó una comprobación pública independiente. No hubo reenvío ni reapertura. El primer paquete y la explicación de la latencia siguen pendientes; el incidente93 permanece abierto.


## Cierre operativo — 1 de diciembre de 2026

**Ambos paquetes tienen publicación confirmada.** El incidente permanece abierto sólo para explicar la latencia/ausencia de ejecución automática del primer evento; no queda una nota pendiente ni procede otro envío.

Guard PR50 (75f3d4fa42d3a157c1a63199a854fe04917cf772) añadió recuperación administrativa auditada de una entrega SENT/2xx con al menos10min sin claim. Exige READY exacto, QUEUED sin token, fuentes/bindings intactos, ausencia de todos los efectos/sesiones/leases y observación fresca de escritores inactivos/versiones exactas. Usa snapshot firmado de5min y bloqueo atómico; conserva event_id/request_id/revisión y una sola capacidad. La entrada administrativa de Work usa ADMIN_WORK y auditId32hex, sin inventar un recibo Telegram.

Guard PR51 (f520e540db32a662e7a33a355a15bbce276b1c5d) separó la identidad del transporte de la identidad editorial en una recuperación auditada: webhook-id distinto ligado a la confirmación administrativa, payload/event_id byte a byte conservados, firma coherente y transporte estable entre reintentos. REPAIR_TRANSPORT permite una sola reparación de una recuperación previa sin marcador; no concede rearmados ilimitados ni borra auditoría. Estos cambios están preservados en producción9e2bd1ad879ca40caba3f889f74077de5d615e1d.

Pruebas: 56 grupos SQL MariaDB11.8.9 aislada (53 administrativos/transporte y3 de lectores reales de portada), concurrencia ocho lectores, firma/callback503→202 y dos casos dedicados de identidad de transporte; npm test y sintaxis aprobados. No se usó GitHub Actions.

Operación auditada115906 rearmó el evento original una vez;115931 reparó su transporte una vez. Inspección115933 acreditó EVENT_ALREADY_RESUMED y SENT/HTTP200, tres intentos de transporte, todavía sin claim. No se realizó un cuarto rearmado. El historial de la automatización seguía en otra nota ya concluida; HTTP200 siguió sin acreditar una ejecución editorial de este paquete. La herramienta run_now rechazó las tareas exclusivamente por evento; no se creó una programación ni otro Motor para eludirlo. El prefijo administrativo transitorio fue retirado; sólo quedó el bloque funcional de portada general y el prompt anterior íntegro.

Ante autorización del operador para continuar, Work atendió directamente el **mismo intento READY7**, mediante las herramientas y políticas oficiales del Motor: ATTEMPT_STARTED, event_id evt_5076f4d1779e2ba95329985050a2275d7487b0caa579d957 y request_id tg_8418806ff904199a9e9c22ac99d177a49a2039b35d47c538156d5731beb1d7d8. No se fabricó un evento ni se amplió la selección. El selector99fd6b0 acreditó PUBLISH/AMBOS/publish-ambos-v4, ANNOUNCED_DEFAULT_AND_DIRECT_CLOSE. Se verificaron SHA256/tamaños de los cuatro materiales, incluido el original JPEG164782bytes; Hero1280×854 y destacada1200×630 separados, sin crédito inventado, fuente original consultada y clasificación completa de cuatro medios sin ampliar destinos.

validar_archivos_opmx devolvió FILES_VALIDATED/LISTO con Shared4baab165-11c8-41a8-8dec-07d086a234cf. Hubo **una sola llamada** publicar_nota_opmx: PUBLISH_SUBMITTED, submission_hash797c2b269a28c89e7cdef06d5d10536248e2c0101d0127d028eefdfc510d3ba5. Dos lecturas dentro de180segundos pasaron de SUBMISSION_PENDING a WRITER_RESULT_CONFIRMED. Se ejecutó validatePublisherSubmissionOutcome del pin99fd6b0 sobre la respuesta auténtica y la identidad original: completionPermitted=true, PUBLISH/AMBOS, OPURO11502, OPOL4348, slug consulta-docente-sep-sustituir-usicamm, receipt_hash fddf632355bdd4d25dad353714c33db7ca195ffd9590846d4b739f975edaf19d, telegramNotice=SENT. finalizar_intento_telegram_opmx devolvió ATTEMPT_COMPLETED; PROCESS_COMPLETE tuvo ACK_CONFIRMED. Capacidades sólo en memoria privada, nunca en este registro ni en archivos.

El recibo es histórico y conserva currentCmsState/publicVisibility=NOT_CHECKED. No se construyeron URLs ni se afirmó comprobación pública independiente. La segunda nota sigue OPURO11479/SENT, sin reenvío ni modificación. El diagnóstico temporal fue restaurado exactamente (nodos/conexiones/settings/grupos) e inactivo.

### Pendiente separado de la recuperación de notas

Falta explicar por qué el callback aceptado no produjo una ejecución visible del consumidor del primer evento incluso tras transporte nuevo. No atribuirlo como hecho a pérdida, deduplicación interna, rate limit ni Carrusel. Las nuevas barreras permiten recuperación segura y evitan duplicados; no demuestran que el planificador del servicio de automatizaciones esté corregido. Issue93 permanece abierto para ese seguimiento técnico. **No reenviar ni reabrir ninguno de los dos paquetes publicados.**
