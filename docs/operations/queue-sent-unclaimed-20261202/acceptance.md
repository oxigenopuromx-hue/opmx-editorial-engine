# Entrega recuperada HORIZONTE sin inicio del Motor

Fecha operativa: 2 de diciembre de 2026, Ciudad de México. Seguimiento: issue #93 de opmx-editorial-engine.

## Resultado

La nota solicitada quedó publicada en HORIZONTE180 mediante el intento original de revisión8. WRITER_RESULT_CONFIRMED, recibo SHA validado, TelegramSENT y ATTEMPT_COMPLETED. No se volvió a emitir el evento, ejecutar reanudar, cambiar request_id, reabrir el paquete ni crear otro consumidor. La recuperación operativa no acredita corregida la causa interna del planificador; issue93 permanece abierto.

## Identidades

- Paquete tg_5685441a3acc53422f571ef1eaec05c9fe8194a4; revisión8; READY.
- Evento evt_b6e5fcc73cf93ef70d4c2e329c2b577631a6f0f3c3113f52.
- Request tg_f0726fec30c0da4eb64dedb0c473578b83d07853538c35339d962e4e2941aab8.
- Destino HORIZONTE; política publish-ambos-v4, PUBLISH, EDITORIAL, DIRECT_MODE_COMMAND, explicit=true, authorized=true.
- Suscripción sub_9bc281c7a2fd562f8f4dca09cd25c5be4eb5388d6e154734.

## Diagnóstico acreditado y contraste con issue93

Inspección administrativa autenticada118595: QUEUED / READY_TO_WRITE; entrega SENT, attempts2, lastStatus200; una suscripción activa; cero filas en los nueve ledgers comprobados (solicitudes, targets, progreso de targets/medios, claims de publicación, submissions, recibos y claims/entregas UPDATE); reasonEVENT_ALREADY_RESUMED. Confirma recuperación previa y ausencia de escrituras acreditadas. No hubo un tercer envío ni otra reparación de transporte.

Observación118597 con paquete/revisión/evento originales: RUNTIME_OBSERVED, versionsMatch=true, noActiveN8nWriters=true; páginas running/waiting/new completas y vacías. El Motor único estaba habilitado. Su último registro consultable era 7669da60-d370-8329-b1a2-0613f4c34200, completado14:40:55UTC/08:40:55CDMX; correspondía a OTRO paquete tg_668d0326ae8f510657a25c496bd8219ea540810d revisión7, publicado OPURO11519/OPOL4365. No atribuir ese resultado a este evento.

Es el mismo patrón observado en tg_aec6b719… y tg_748070…: HTTP200/SENT confirma recepción de transporte, no claim del Motor. El catálogo disponible no expone la traza interna de planificación por event_id. No se demuestra si hubo pérdida, deduplicación, coalescencia, límite o latencia. Tampoco se identifica Python, Carrusel o WordPress como causa. No se deshabilitó ni actualizó la suscripción/Motor para forzar un arranque. El siguiente paso del issue93 exige traza del consumidor que acredite procesamiento o descarte de cada evento aceptado; cero entregas faltantes no prueba cero intentos sin reclamar.

## Continuación autorizada del mismo intento

Con la instrucción expresa de Dirección y ausencia de efectos acreditada, se usó iniciar_intento una sola vez; ATTEMPT_STARTED devolvió el event_id original. Su capacidad se conservó sólo en memoria privada y nunca en archivos, notas o documentación. PROGRESS_START, revisión de fuentes y progresos posteriores tuvieron acuse confirmado por Telegram.

Los seis flujos de textos/caption/original se verificaron por tamaños y SHA256 antes de interpretar. chooseMotorPolicy99fd6b0 y sus imports completos acreditaron la orden directa /publicar Horizonte; chooseGeneratedImage68134a5 devolvió generate=false. El request canónico calculado coincidió exactamente con la conciliación.

El único texto editorial almacenado era https://www.facebook.com/share/1HzbVCcLbN/ . La lectura directa pública resolvió al post40660703143543310 de Angel Mora Rojo; sólo entregó vista previa, no cuerpo completo. La herramienta web tampoco abrió el post. Se localizó y LEYÓ la crónica original coincidente de HOY BCS, fechada27/11/2026: https://hoybcs.com/postura-de-la-presidenta-es-contra-la-reeleccion-en-bcs-que-se-someta-a-la-voluntad-de-sus-gobernados-manuel-cota/ . La nota final atribuye expresamente la información al medio y conserva la fecha de las declaraciones; no afirma haber leído todo el post ni presenta el hecho como ocurrido el2/12. No se completaron hechos desde recuerdos o desde el contexto BCS de octubre. Redacción informativa propia, breve, sin reproducción extensa ni citas textuales añadidas.

Foto original ti_ded1c26a8badf95b18410bb5c3bf58d6b2475d05, SHA1b6ee073990f7348d50904546a87fefdda9390eb3cf4ddded95e4c7018254987, 73722bytes,1080x720. Rol Hero autenticado por caption e inventario. Inspección visual y selección con helperda075330; no se inventó autoría ni pie. Hero derivada JPEG1080x720/63895bytes, sin recorte; destacada1200x630/61418bytes con foco visual0.56/0.47, recorte{x:0,y:55,width:1080,height:567}. toEditorialJpeg2de3271 y cropFeatured0d3d672 ejecutados completos; copias visualizadas. Crédito/leyenda vacíos, original intacto. Sin interiores ni carrusel solicitado.

Se consultaron los cuatro catálogos vivos completos y se ejecutaron los helpers fijados. Archivo: OPUROPolítica3, OPOLPOLÍTICA2/secundaria null, LIBERALPolítica2; HORIZONTEpolitica28, tema10, bcs2, loreto8, news. Sólo HORIZONTE fue autorizado/publicado. El HTML OPURO y su URL estimada se conservan exclusivamente como archivo técnico conforme al contrato; no acreditan publicación en OPURO ni se entregan como enlace público.

Maestros vigentes completos obtenidos de main con hashes Git comprobados: plantilla/CSSv5, promptv4.10, contratoEDITORIALv1.5 y Gutenbergv1.1.1. MASTER validado localmente contra contrato, plantilla/base64 conservados, keyword natural, título de59caracteres, subtítulo157, Gutenberg nativo y preflight vivo de HORIZONTE aprobados. applyHomePlacementInventorye8a4ae1 omitió la opción ausente. Sin modificación de fuentes, políticas, revisión ni destinos.

## Publicación y recibo

validar_archivos una vez: FILES_VALIDATED / LISTO / bytesVerified=true / MASTER_SEMANTICS_VALIDATED; Shared4baab165-11c8-41a8-8dec-07d086a234cf. No hubo reserva o escritura durante ese preflight. Argumentos construidos con helper48609ef; controles manuales omitidos.

publicar_nota una vez: PUBLISH_SUBMITTED a15:23:13UTC aproximadamente; submission_hash31161fae07566b7a7c422b6dad1f77b6530e780ced5cfe3fd24a59a255eefd9b. Una lectura posterior dentro del límite180segundos acreditó WRITER_RESULT_CONFIRMED, HORIZONTE180/statuspublish, slugmanuel-cota-evaluacion-ciudadana-reeleccion-bcs y TelegramSENT. validatePublisherSubmissionOutcome99fd6b0 ejecutado sobre respuesta auténtica e identidad original: completionPermitted=true, receipt_hasha22900864b8780706954e766e2774f3b1789d91d7fb004e8f52b07333369880d. finalizar_intento una vez: ATTEMPT_COMPLETED. PROCESS_COMPLETE: ACK_CONFIRMED.

El recibo conserva historical=true/currentCmsState=NOT_CHECKED/publicVisibility=NOT_CHECKED. Las siguientes lecturas son pruebas independientes, no alteraciones del recibo ni otra publicación.

## Lectura independiente del CMS

La REST pública del CMS requiere autenticación: lectura sin credenciales401. No equivale a ausencia de publicación ni provocó un reenvío. Se utilizó la credencial existente de HORIZONTE en el diagnóstico inactivo8N9PeGuwAk9KjbMo para un GET del post180, sin extraer credenciales ni ampliar permisos. Ejecución118667: HTTP200, id180, publish, título originalexacto, content.raw y excerpt.raw exactamente iguales al MASTER, categorías28/tema10/región2/municipio8; featured_media179 y ehc_hero_id178. La URL CMS devuelta está protegida y no debe confundirse con el frontend público. Lectura directa de esa rutaCMS403. Evidencia de la página pública y enlace final se registra al pie.

Ambos diagnósticos temporales (v8wp9zbZv9KxTL9y y8N9PeGuwAk9KjbMo) fueron restaurados exactamente en nodos, conexiones, settings y grupos e inactivos. Ningún workflow de producción, secreto, permiso, release Guard, suscripción o programación fue modificado. Sin GitHub Actions ni nuevos posts de prueba.

## Integridad de entrega

- MASTER SHA25641bfb0c211e3132e0fc3283207763b8d1f2707b6048830020767f25702a6a4fb.
- Hero JPEG SHA256eb522340a66eaec1226c5599f1dae537f40a9306a3eea9afe5ea7831bec049e3.
- Destacada JPEG SHA25614c59fbb15944b7729d3c429e7630c91b7236155259e69ec7df6a3df6bc45d02.

No reenviar /listo, reanudar ni publicar de nuevo este paquete. Issue93 sigue abierto por el consumidor, separado de la nota ya recuperada.

## Página pública comprobada

La portada pública HTTP200 contiene un enlace a la nota. Se siguió ese enlace real (no se afirmó como válida una URL deducida de la raíz del dominio): https://horizontedecalifornia.mx/lecturas/manuel-cota-evaluacion-ciudadana-reeleccion-bcs/ . GET final HTTP200 con título exacto. La ruta canónica de HORIZONTE es /lecturas/{slug}/; una prueba anterior de la raíz/{slug}/ devolvió404 y no se presentó como enlace de publicación. Los enlaces y código del flujo vigente confirman /lecturas/. Estos resultados son lecturas independientes posteriores al recibo.
