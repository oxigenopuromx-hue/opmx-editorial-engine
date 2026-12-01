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
