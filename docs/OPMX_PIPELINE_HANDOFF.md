# OPMX Pipeline — Handoff maestro

## Corte 2 diciembre 2026 — c570 reabierto en revisión10, OPOL

Con solicitud explícita de Dirección en Work, se resolvió la reapertura de tg_c570a4d538043825fa68ac54a8f993543df91488: READY9/BLOCKED/RECONCILING pasó por la reapertura oficial a OPEN10, confirmada en ejecución119549 (11:37:50 CDMX). Se conservaron los cinco IDs/estados/SHA del inventario, PDF144333bytes y Hero152094bytes. No hubo llamada a Publisher ni sellado de la nueva revisión. Falta que el editor aclare el enfoque del PDF y cierre la revisión; el archivo contiene Rentas Justas, IECM y tormenta invernal.

Causa de la reapertura: el manifiesto seguía acreditando el MCP anterior a PR55. Se omitió actualizar ese pin durante la instalación de la cola. Guard PR57 actualiza sólo versión/hash, tras cotejo íntegro de seis grafos y prueba de que restaurar únicamente el lector previo reproduce exactamente el hash anterior; cinco flujos sin cambios. Desplegado/actual da3120b221393524944aa9c8bf00ad09dfadbad6, Hostinger01a237d4-693e-7230-83d0-dc2d3c3bbbbb. Runtime119541 ya confirmó versiones coincidentes y escritores libres. Dos grupos de pruebas y18 alteraciones rechazadas; inactividad y barreras conservadas.

Inspección119511: cero registros en nueve ledgers, sin targets propios. CMS119533: coincidencias anteriores de rentas, ninguna de este paquete. /conciliar reanudar no aplica a BLOCKED; /abrir usa conciliación transaccional y ya funciona con la acreditación corregida. El diagnóstico temporal quedó idéntico e inactivo. Registro completo: docs/operations/reopen-c570-20261202/acceptance.md y evidence.json. La aceptación automática de recuperación de la cola de issue93 sigue siendo un seguimiento separado.

## Corte 2 diciembre 2026 — cola durable del Motor instalada

Release final106289a0c4db1ab12067a6652090026a5c1e69d4 (PR56, empaquetado Code como .txt, npm test aprobado); despliegue actual confirmado10:04 CDMX y corte durable conservado después del reinicio. Cambio funcional Guard PR55 integrado y desplegado en Hostinger: c72be331a01dba7dca3c3151404d55663b377c72 (fuente 4f7886edcc0a5ce69e9314121f331c4d6271b7e2). MCP activo db2ebc1d-4dae-4b3c-8064-04a1081f4c1d: sólo cambió Formatear fuente privada MCP; los otros232 nodos, conexiones, grupos y settings se conservaron. El Motor único6ae9095256948191b33f1e023fbfbf8b mantiene el prompt anterior íntegro tras un prefijo de cola, los tres triggers READY/PREVIEW/CAROUSEL y ninguna programación periódica.

Para nuevos READY, Guard conserva una cola autenticada y permite hasta tres avisos auditados al mismo consumidor si el callback fue SENT/2xx, el intento sigue QUEUED sin token y no hay efectos. Retrasos120/300/600s desde el SENT anterior; límite8 de transporte. Mantiene evento, revisión y request_id; cada nota conserva claim atómico y todas las validaciones originales. El Motor puede recoger hasta cinco pendientes distintos por ejecución. No se recuperan históricos automáticamente. Corte durable: 2026-12-02T15:58:07.450Z (09:58:07 CDMX).

Pasaron59 comprobaciones de integración MariaDB11.8.9 aislada y39 del formateador MCP real (98). Lectura auténtica posterior: MOTOR_QUEUE_OBSERVED, cola vacía, write_authorized=false/retry_permitted=false; recibo original HORIZONTE180/SENT preservado. Hostinger mostró despliegue completado/actual y dependencias sin vulnerabilidades. No se publicó una prueba. Primera recuperación automática real pendiente de observar; el origen interno del desfase de planificación no está acreditado. Issue93 permanece abierto.

Evidencia, límites, instalación y reversión: docs/operations/motor-durable-queue-20261202/acceptance.md y release-evidence.json. Diseño/código: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/55.

## Corte 2 diciembre 2026 — HORIZONTE recuperado con el intento original

Paquete tg_5685441a3acc53422f571ef1eaec05c9fe8194a4, READY8, EDITORIAL/HORIZONTE: inspección118595 confirmó SENT/attempts2/HTTP200, EVENT_ALREADY_RESUMED, QUEUED/READY_TO_WRITE y cero efectos en nueve ledgers. Runtime118597: versiones coincidentes, escritores inactivos. Motor habilitado, su último resultado visible correspondía a otro evento. Se continuó en Work con autorización de Dirección mediante claim único del evento original, sin otro reenvío/reanudar ni cambio de request_id. PUBLISH_SUBMITTED único, recibo validado a22900864b8780706954e766e2774f3b1789d91d7fb004e8f52b07333369880d: HORIZONTE180 publicado, TelegramSENT y ATTEMPT_COMPLETED.

Lectura CMS autenticada118667: título/cuerpo/subtítulo exactos, politica28/tema10/bcs2/loreto8/news, Hero178 y destacada179. Página enlazada desde portada pública comprobada HTTP200 en https://horizontedecalifornia.mx/lecturas/manuel-cota-evaluacion-ciudadana-reeleccion-bcs/ . Fuente original localizada en HOY BCS y atribuida con fecha27/11; seis flujos originales íntegros. Diagnósticos restaurados exactamente/inactivos, sin despliegue, Actions, consumidor ni suscripción nuevos. [Evidencia y aceptación](operations/queue-sent-unclaimed-20261202/acceptance.md).

**Issue93 sigue abierto por el consumidor/planificador.** La recuperación manual de otra nota no demuestra corregida su falta de inicio automático; HTTP200 no acredita claim. No reenviar ni reabrir HORIZONTE180. Los cortes anteriores conservan historia.

## Corte 1 diciembre 2026, 18:17 CDMX — carrusel entregado y nota original recuperada

Carrusel tg_7f09542614c39230dafb56bcfea06baf02df8d76 READY9: Python3.12.16 rechazado por una exigencia textual de3.12.14. GuardPR54 desplegado9293b9c6; preflight auténtico con renderer sin modificaciones y equivalencia RGBA8/8, dependencias exactas e aislamiento conservado. Motor único actualizado/recuperado el mismo job mediante auditoría e917a8b6fd504b3e923024de4958ae16; CAROUSEL_DELIVERED, Telegram7699, tres láminas/PDF/copys, ZIP67d5c701a8e8d36c25082f128def918338f64fc348f14f01a417c44cb254b83d. Nota web11507/4353 intacta. [Diagnóstico, pruebas y aceptación](operations/carousel-python-runtime-20261201/acceptance.md). Sigue revisión humana para redes.

Después se atendió tg_748070bd95b34025c405d8b0670ed00adfbdd2d0 READY12, LITERAL/AMBOS: inspección116913 acreditó SENT/attempts2/HTTP200, QUEUED/READY_TO_WRITE y cero efectos pese a recuperación previa. No se reemitió ni cambió request_id. Work reclamó/procesó el mismo intento con fuentes, fotos y literal verificados; un solo Publisher, recibo validado c7544caeea3169ed034bfc723227f060c5ca1dcce410dd015e4f276e29a0a416: OPURO11514/OPOL4360 publicados, TelegramSENT, ATTEMPT_COMPLETED. [Identidades, evidencia y límites](operations/queue-sent-unclaimed-20261201/acceptance.md). **La causa interna del planificador sigue sin determinar; issue93 permanece abierto.** No confundir recuperación manual con corrección del consumidor. No reenviar ni reabrir los paquetes. Sin Actions, nuevo consumidor ni suscripción.

## Seguridad Publisher — 1 diciembre2026,13:37 CDMX

Corregidas las tres vulnerabilidades de mysql2@3.24.6 detectadas por Hostinger (una alta, dos moderadas). Guard PR53 integrado/desplegado a34b2ce5907cd0d7a0654436d9a9eacd0f93a1b3, dependencia fijada3.26.0 y lockfile actualizado. Conserva la revisión previa f5841649, incluida la actualización de Carrusel de PR52. Pruebas: npm test/151 archivos,56 grupos SQL concurrentes,22 contratos/reaperturas/transporte y8 regresiones de seguridad aisladas. Hostinger: «No se encontraron vulnerabilidades», escaneo13:37; despliegue completo48s. Diagnóstico autenticado116364 HTTP200 en salud DB y PREVIEW; inactivo y sin modificación. Sin nuevas publicaciones, cambios de credenciales ni GitHub Actions. [Aceptación, fuentes y límites](operations/mysql2-security-20261201/acceptance.md). No afecta el seguimiento del planificador en issue93.

## Corte vigente — 1 diciembre 2026: portada principal activa y cola recuperada

**Issue38 activo**: `/opciones portada-general OPURO excluir|incluir|conservar` dentro de `/nuevo` o sesión de recuperación antes de `/listo`. Guard PR49/producción9e2bd1ad879ca40caba3f889f74077de5d615e1d, Shared4baab165-11c8-41a8-8dec-07d086a234cf, MCPadad04f2-3024-4b66-9fcf-21b0e4b05978, receptor e4b7e192-d126-4652-9531-9e7e1bb16b1a. Motor único con helper/política de portada en e8a4ae1161cebdc24ce2f3a5fc69e63310a1357c. Gates auténticos y readback booleano; conserva herencia de CREATE fallida y separación de portadas de categorías. Pruebas SQL/Node/nodos, contrato CMS leído y runtime115965 versionsMatch=true. Activación verificada; ninguna nota de prueba publicada para simular una elección. [Aceptación y reversión](operations/issue38-home-placement-20261201/acceptance.md). El corte previo que lo identifica como candidato es histórico.

**Las dos notas de issue93 ya están publicadas**: tg_aec6b719a1c7967fc1912bb140552e6fd2820653 READY7 se atendió en Work con claim único y policy auténtica del mismo intento: OPURO11502/OPOL4348, WRITER_RESULT_CONFIRMED, TelegramSENT y ATTEMPT_COMPLETED. tg_d3d0fe9d2672fc6521a6374b46fa1679d1b47079 conserva OPURO11479/SENT. No reenviar ni reabrir. Guard PR50/51 instalaron recuperación SENT-sin-claim auditada y transporte nuevo con identidad editorial intacta, pero los callbacks200 por sí solos no iniciaron el primer evento; la causa interna del planificador continúa sin determinar. Issue93 queda abierto por esa investigación, sin publicación pendiente. [Evidencia y límites](operations/queue-sent-unclaimed-20261130/acceptance.md). Diagnóstico temporal restaurado exactamente e inactivo. Hostinger automático existente, sin GitHub Actions.

## Actualización de continuidad — 30/11/2026, Carrusel y reaperturas #91

La elección original de Ometepec sí estaba guardada: enabled=true, revisión14, mensaje7426, 16:44:58 local. Los cierres de recuperación20 (snapshot16) y23 (snapshot20) hacían que el resumen mostrara requested=false y que el backlog descartara el paquete. Ese NO no equivalía a ausencia de orden; no era necesario pedir repetir /carrusel. Guard PR48 corrige la herencia del opt-in hasta la primera publicación acreditada, conserva las barreras contra UPDATE/duplicados y expone la elección original. Producción6bf7363f62898a3ce97d268d3aba08f8f305592f, 13/13 pruebas del store con adaptador SQL transaccional, Hostinger sin Actions.

Lectura autenticada113372: requested=true, elección14 y cierres20/23; job car_d20781f897df533371e783ddde2aa9e8a7dd67dad1612616 creado para revisión23 desde el recibo de la orden original. Evento entregado al Motor y ejecución250e81be-6254-8333-af6b-ef8e99694a40 iniciada19:27 local. La creación del trabajo no acredita entrega del ZIP; consultar estado y acuse antes de afirmar CAROUSEL_DELIVERED. OPURO11450 no cambió. [Informe y evidencia](operations/issue91-carousel-recovery-20261130/acceptance.md). Drive: mismo seguimiento corregido en su lugar, ID1hIDaJQ7Xgv4EZY8HE8WCkavnfgFh1eWo.

## Actualización de continuidad — 30/11/2026, Ometepec #89 resuelto

La revisión23 de tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899 está publicada en OPURO11450 con su request original y las mismas imágenes. #87 pasó su aceptación real y está cerrado. El bloqueo posterior se reprodujo en el gate CREATE LITERAL: el parser de texto rechazaba los bloques de fotos interiores. Guard PR46 verifica esos bloques contra archivo/proof/IDs originales antes de comparar el texto; PR47 concilia el cierre con el recibo PUBLISH real, runtime inactivo y CMS coincidente. Producción Guard737230561066ad59102d8cbf5ce9962c9cc8f62c, Hostinger sin Actions, 34/34 pruebas.

Aceptación113281: FINAL_PUBLICATION_CONFIRMED. Cierre auditado113278: intento COMPLETED, fence RECONCILING y aceptación COMPLETE. Ledger6404 PUBLICATION_RECONCILED y6405 PROCESS_COMPLETE. Texto y fotografías conservados; página pública HTTP200 comprobada. Contenedor READY mantiene historial, no implica procesamiento pendiente. No reenviar CREATE ni reabrir para resolver este aviso. telegram_notice sigue NOT_RECORDED; no se atribuyó un acuse de Telegram inexistente. El diagnóstico temporal quedó restaurado e inactivo. [Informe y evidencia](operations/issue89-literal-inline-publication-20261130/acceptance.md).

## Actualización de continuidad — 30/11/2026, argumentos Telegram #87

El paquete Ometepec tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899, revisiones16/20, fue anunciado como REQUEST_CONFLICT aunque el último error registrado era INVALID_ARGUMENT de preflight por controles manuales. Conciliación real112950: RECONCILIATION_VERIFIED, OPURO BLOCKED y rollback; búsqueda CMS112964: cero coincidencias de Rigoberto Chacón en seis estados.

Se añadió un constructor de argumentos y se aplicó al mismo Motor el bloque de contrato Telegram, con lectura posterior exacta. Pin del helper: 48609ef576674ea80c6de77b02c289ba249567b1. Telegram omite destinos, modo_contenido y texto_literal; conserva destino singular, request_id, original LITERAL y prueba de Guard. No se debilita el formulario manual ni el servidor. Ocho grupos de pruebas aprobados, incluida reproducción contra el clasificador activo sin IO.

El resto del prompt anterior permanece idéntico. No se reanudó ni reenvió automáticamente el intento bloqueado: el paquete conserva revisión20 y necesita su recuperación administrativa explícita o una nueva confirmación auténtica desde /abrir y /listo. Consultar [contrato de argumentos](TELEGRAM_FILE_ARGUMENTS_V1.md) y [registro operativo](operations/issue87-telegram-file-arguments-20261130/acceptance.md). Issue87 sigue abierto hasta la aceptación real posterior. Sin GitHub Actions.

## Actualización de continuidad — 30/11/2026, revisión editorial del carrusel

Entrega real de #83 confirmada: job car_d9008a40ed40ecf2592b310fee9b09b75ea6f6d66431e4f1, revisión 23, mensaje Telegram 7405 y ZIP SHA256 384851e2bff275e5441cf9aa77ad0a2d8a7ad7c6492a9933f6d2b53d3c69a74a. El pendiente de transporte del corte anterior queda resuelto; aprobación editorial continúa pendiente. Dirección pidió un encargo a Engineering y correcciones de preparación en Publisher. Consultar [continuidad y verificación](operations/issue83-carousel-20261129/editorial-review-20261130.md), [política editorial](TELEGRAM_CAROUSEL_EDITORIAL_V1.md) y [encargo a Engineering](operations/issue83-carousel-20261129/engineering-handoff-20261130.md). El motor de Carrusel permanece en 0e11ed4d59deef4415f675208f539d5b25b60117; el cambio no regenera ni reenvía trabajos entregados. Los cortes siguientes conservan historia.

## Actualización de continuidad — 29/11/2026, carrusel Telegram #83

Carrusel OPURO opcional implementado y desplegado mediante Guard PR #43, commit f929b2e87ccb307ad7eab9180bdb45f3715d8b09 en release/production. MCP y receptor activos; el mismo Motor conserva READY/PREVIEW y añade opmx.carousel.ready. Catálogo actualizado, suscripción de carrusel activa y pin PREVIEW conciliado. Predeterminado apagado. Pendiente exclusivamente aceptación real Telegram → ZIP con orden auténtica; no afirmar entrega ni cerrar #83 antes de verificarla. Consultar [aceptación y continuidad](operations/issue83-carousel-20261129/acceptance.md) y [guía de carrusel](TELEGRAM_CAROUSEL_V1.md) antes de modificar o continuar. Los apartados siguientes preservan antecedentes y no sustituyen esta actualización.

Estado vigente de Publisher Telegram: 26/11/2026. Las imágenes interiores del #62 y la publicación posterior del #55 están instaladas. Para añadir un medio a una nota existente, consultar [Publicar un paquete existente en otro medio](PUBLISH_TO_ADDITIONAL_DESTINATION_V1.md) y su [aceptación de producción](operations/issue55-additional-publication-20261126/acceptance.md). Se conserva el mismo Motor; no se usan GitHub Actions.

Los cortes siguientes registran historia, incluido el [estado del 4 de noviembre](operations/PUBLISHER_TELEGRAM_ESTADO_2026-11-04.md); no identifican necesariamente los flujos o versiones actuales.

## Propósito
Punto de entrada técnico para cualquier instancia de ChatGPT Work que opere el flujo OPMX desde la salida editorial hasta distribución social.

## Hito Telegram — publicar por defecto, 2026-11-04

Decisión del usuario: PUBLICAR AMBOS por defecto; DRAFT sólo con `/borrador`
explícito. Implementación v1 preparada en `tools/telegram/` y contrato
`contracts/TELEGRAM_PUBLICATION_POLICY_v1.0.md`; exports completos sanitizados en
`workflows/telegram/`. No cambia el Publisher de 91 nodos ni Social.

Terminado/probado: 15 pruebas Node/VM aprobadas y 11 configuraciones de nodos
válidas en n8n. Incluyen cierre acreditado, órdenes reenviadas, integridad,
selección por message_id y preservación de paquetes cerrados históricos.
Esto no constituye prueba Telegram→WordPress ni publicación real.

Estado: **configuración activada y leída de vuelta, 22:56 UTC**. Receptor
`OSi8AcnzLlI0csRu`, versión publicada `6dcedb03-e0da-4637-b97f-b0f13f61164e`,
36 nodos. Motor actualizado, habilitado y con programación por evento conservada;
selector fijado al commit `70040428b241b592756bfeb7b165746fec2bc2a0`.
Publisher permanece en `c29101d9-afaa-45b9-990e-1047ce2a19a9`, sin cambios.

QA n8n aislado `Q6ikbrEyNHLIJ2m7`, ejecución manual `3271`: SUCCESS,
16 aserciones, cero IO externo y cero posts. Desactivado en proyecto personal,
sin credenciales, tablas ni llamadas HTTP/Telegram/WordPress. Se corrigió la
agrupación visual existente del receptor para incluir sus siete nodos nuevos;
validación final sin advertencias. Fuentes/generadores y JSON completos en main.

Pendiente: observar la primera nota real nueva y comprobar PUBLISHED/SENT por
destino; **no se realizó prueba real Telegram→guard→WordPress** en este cambio.
Bloqueos de activación: ninguno observado. Paquetes anteriores abiertos sin aviso
de política requieren orden directa; READY históricos no cambian. Reversión y
límites en el estado operativo y contrato. Las claves idempotentes no cambian.

## Fuente de verdad
- GitHub `main` es la fuente de verdad técnica y versionada.
- Los chats sirven para dirección, decisiones y aprobación.
- Work implementa, prueba y documenta.
- Si una conversación contradice código o documentación vigente en `main`, prevalece `main`.
- Nunca guardar secretos, tokens, contraseñas ni credenciales en el repositorio.

## Cadena
Motor Editorial OPMX → Publisher n8n → WordPress OPURO/OPOL → Social Distribution Engine n8n → plataformas.

## Estado al 2026-10-23
### Motor Editorial
Contratos vigentes ya versionados en `contracts/`, incluyendo Protocolo v4.2 y Salida Editorial v2.2.

### Publisher
Versión operativa vigente y validada: `OPMX Publisher MEDIA v1.2.12`, versionada en `workflows/publisher/`. El usuario confirmó una ejecución real exitosa el 2026-10-23, incluyendo una categoría OPURO que no pertenecía a la antigua whitelist embebida. v1.2.12 elimina exclusivamente la whitelist embebida de categorías OPURO: la categoría sigue siendo obligatoria y `OPURO — Buscar categoría` + `OPURO — Resolver categoría` consultan WordPress y exigen coincidencia exacta normalizada para obtener el ID; no se crean categorías automáticamente. OPOL conserva su catálogo embebido y validación jerárquica. v1.2.11 permanece como rollback probado y v1.2.10 como baseline histórico.

Regla: no modificar Publisher para resolver necesidades de Social salvo incompatibilidad contractual comprobada y aprobada.

### Social Distribution Engine
Estado vigente: **v1.0.1 OFFLINE_PREFLIGHT_TESTED**. No se ha importado/ejecutado
en n8n nativo ni publicado en plataformas. No confundir las pruebas Node con esas pruebas.

Terminado el 2026-10-25:
- Contrato técnico `contracts/SOCIAL_DISTRIBUTION_CONTRACT_v1.0.1.json`; entrada
  wire mantiene `social_contract_version=1.0`. Exige `source_site=OPURO`, booleans
  reales, nueve targets explícitos y nueve resultados de plataformas distintas.
- Tres exports v1.0.1 completos y desactivados: coordinador, preflight staging y
  preflight Threads. Son subworkflows, no webhooks públicos sin autenticación.
- El coordinador devuelve nueve ramas independientes con consolidado validado.
  No llama staging ni workers remotos durante simulación.
- Los exports v1.0 se preservan históricamente, pero tienen incompatibilidades
  conocidas y **no deben activarse**; ver `changelog/SOCIAL_v1.0.1.md`.
- `tools/social/` permite regenerar exports, ejecutar pruebas y verificar que no
  divergen del código fuente. Validadores Ajv empaquetados sin dependencia npm en n8n.
- Corregidos sólo punteros documentales atrasados del Publisher en manifest y
  fuentes maestras. Los tres exports Publisher y maestros no cambian.

Probado:
- 35 pruebas Node aprobadas, incluyendo ejecución de los Code nodes exactos del
  JSON en VM sin red, rechazo de entradas inválidas, consolidado de nueve estados,
  `dry_run` sin IO externo, live bloqueado, hash/firma del binario y preservación.
- JSON Schema 2020-12 de entrada/salida, generación reproducible, grafo y
  `git diff --check`. Audit npm incluyendo desarrollo: 0 vulnerabilidades reportadas.
- CI agregado para repetir build-check/tests. No declarar aprobado CI remoto
  hasta consultar la ejecución GitHub correspondiente.

No terminado / bloqueos:
- **Idempotencia efectiva pendiente:** no hay almacén durable elegido, provisionado
  ni adaptador con claim atómico. Requisitos en `docs/SOCIAL_DURABLE_STORE_REQUIREMENTS.md`.
  El gate `LIVE_BLOCKED` está en código, no admite bypass por input/variable.
- Falta comprobar versión/configuración n8n (Merge 9 inputs y built-in crypto),
  importar la revisión nueva y ejecutar el primer dry run nativo.
- Fase 1 sigue exclusivamente OPURO (`oxigenopuro.com.mx`). `IMAGEN_SOCIAL` sigue
  siendo un tercer asset manual de Canva posterior a Publisher; no HERO/interior.
- Staging objetivo aprobado: WordPress OPURO temporal, no R2, mediante
  `OPMX_OPURO_WP_BASE_URL`. v1.0.1 sólo inspecciona/prepara metadata offline; no
  sube ni elimina medios. Retención siete días desde distribución terminada,
  fecha de limpieza aún null durante preflight.
- Pendientes: upload/readback WordPress, OAuth/permisos por red, publicación,
  readback remoto y pruebas persistentes de duplicado/concurrencia/timeout.
- Threads conserva propuesta de formato, no nueva aprobación editorial. El helper
  offline ya lee `media.social.alt_text` y produce saltos de línea reales.
- TikTok sigue bloqueado por migración/verificación del CMS definitivo;
  YouTube Community y WhatsApp Channel siguen `SKIPPED/MANUAL_REQUIRED`.

Siguiente paso: importar v1.0.1 en un workflow de prueba **separado del Publisher**
y ejecutar `dry_run=true`. En paralelo, el chat principal debe aprobar el servicio
persistente que cumpla los requisitos de idempotencia; no se selecciona uno aquí.
Sólo después implementar store y adapters, empezando por el orden de habilitación
de `SOCIAL_INTEGRATION_CHECKLIST.md`. No activar publicaciones ni limpieza antes.

Debe construirse como workflow independiente y conectarse posteriormente al Publisher mediante contrato explícito. No crear un workflow monolítico.

Destinos previstos:
X, LinkedIn, Google Business Profile, Facebook, Instagram, Threads, TikTok, YouTube y WhatsApp Channel.

Cada rama debe ser independiente y terminar en `SUCCESS`, `FAILED` o `SKIPPED`.

YouTube Community y WhatsApp Channel deben permanecer `SKIPPED/MANUAL_REQUIRED` mientras no exista una vía oficial adecuada y aprobada.

## Reglas funcionales ya aprobadas
- X / LinkedIn / Google Business / Facebook / Instagram: `SUBTITULO + "\n\n" + URL_OPURO`.
- TikTok PHOTO: título = `TITULO_SEO`; descripción = `SUBTITULO`; sin URL_OPURO.
- YouTube deseado: `SUBTITULO + "\n\n" + URL_OPURO`; imagen derivada 1:1 con recorte alineado arriba, sin alterar el original.
- WhatsApp Channel: compartir URL_OPURO manualmente para generar link card.
- Threads: rama independiente. Su formato definitivo y API deben cerrarse durante diseño/implementación contra documentación oficial vigente.
- La imagen social original nunca debe alterarse para satisfacer otra plataforma; las transformaciones son copias derivadas.

## Principio arquitectónico
ChatGPT toma decisiones editoriales. n8n ejecuta y valida operaciones técnicas.

## Protocolo de hitos para Work
En CADA hito relevante:
1. Actualizar este archivo con estado, versión vigente y siguiente paso.
2. Actualizar `docs/SOCIAL_DISTRIBUTION_ARCHITECTURE.md` si cambia arquitectura o comportamiento.
3. Actualizar `docs/SOCIAL_PLATFORM_MATRIX.md` si cambia una plataforma, API, permiso o estado.
4. Versionar workflows JSON completos/importables; no documentar sólo fragmentos.
5. Registrar contratos nuevos o modificados en `contracts/`.
6. Dejar un resumen breve: hecho / probado / pendiente / bloqueos.
7. No declarar algo “probado” sin evidencia de ejecución.

## Siguiente hito
Prueba n8n nativa del preflight v1.0.1 y aprobación del almacén durable. Después,
claim atómico + staging WordPress + primer adapter real con verificación, sin
modificar Publisher. Faltan aprobación funcional del formato Threads y sus pruebas.


## Unificación Motor Editorial — 2026-10-23

Este repositorio también será el punto de convergencia versionado de los maestros del Motor Editorial OPMX. La migración se hace sin degradar componentes ya más nuevos de `main`.

Reglas:
- No sustituir `SALIDA_EDITORIAL_OPMX_v2.2.json`, `PROTOCOLO_EDITORIAL_OPMX_v4.2.md` ni otros contratos técnicos vigentes por archivos históricos sólo porque provengan de un chat anterior.
- Las cinco familias maestras del Motor se resuelven por versión semántica máxima; sufijos de copia no son versión.
- Los contextos `05_CONTEXTO_EDITORIAL_*.json` son opcionales y se resuelven por familia y versión semántica máxima.
- Hechos actuales verificados prevalecen sobre cualquier contexto editorial.
- `workflows/publisher/OPMX_Publisher_MEDIA_v1.2.12.json` es la versión vigente y validada; v1.2.11 permanece como rollback probado y v1.2.10 como baseline.
- `workflows/social/` permanece separado del Publisher y sigue el contrato Social activo.
- No reconstruir Template, CSS, Prompt Maestro, catálogo ni contrato MEDIA desde memoria. Su incorporación al repo debe hacerse desde el archivo fuente vigente exacto.


## Gutenberg editorial rendering — 2026-10-24

Se agregó `docs/GUTENBERG_EDITORIAL_RENDERING_CONTRACT_v1.0.md`: especificación del próximo adaptador Gutenberg del Publisher. Define bloques nativos, clases semánticas, separación entre contenido y chrome del frontend, UTF-8, validación de readback y compatibilidad OPURO/OPOL.

Estado: piloto visual verificado en OPURO con el borrador `post_id=2790` (“Claude Duet”). El Publisher vigente **no se ha modificado**: `SALIDA_EDITORIAL_OPMX_v2.2.json` sigue declarando `clean_html`. La migración a `gutenberg_blocks_v1` requiere una versión contractual y un workflow Publisher nuevos, pruebas de bloque y aprobación antes de activarse.


### Decisión adicional — cuerpo compartido

`GUTENBERG_EDITORIAL_RENDERING_CONTRACT_v1.0.md` ahora fija `content_gutenberg_v1` como futuro cuerpo editorial canónico compartido por OPURO y OPOL: un documento con bloques Gutenberg nativos, no un bloque HTML monolítico. El Motor entrega blueprint estructurado; Publisher serializa y valida; cada frontend aplica su piel de marca. Pendiente: contrato formal, Publisher vNext, serializador, pruebas y CSS de paridad OPOL.


## Corte 30 noviembre 2026 — cola93 y portada38

Incidente93: dos READY7 con evento SENT/HTTP200 sin claim al primer corte. tg_d3d0fe9d2672fc6521a6374b46fa1679d1b47079 arrancó a20:38:20CDMX y luego obtuvo WRITER_RESULT_CONFIRMED/PUBLISH OPURO11479, avisoTelegramSENT, request_id tg_39115b810a476aec93e276933c8d362fb6f29b8b1ea91a4e8cb51dc57b510aa0. No hubo reenvío ni reapertura administrativa. tg_aec6b719a1c7967fc1912bb140552e6fd2820653 seguía sin inicio confirmado. No afirmar pérdida definitiva de eventos ni causa interna de planificación. Seguimiento abierto: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/93 y docs/operations/queue-sent-unclaimed-20261130/acceptance.md. Probe inactivo restaurado exactamente.

Issue38 permanece pendiente de producción. Candidato probado y guardado en PR borrador https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/49 (4588a3c013a6ae5e489294724725264d1bad9738): comando portada-general, almacén/proyección, gates y candidatos de nodos, booleanos estrictos y readback. No está activo en Telegram. No integrar sin resolver herencia en CREATE reabierta, composición completa, contrato REST vivo, bloque del Motor y pins/corte coordinado. STATUS.md del PR enumera pendientes y evidencia (npm test,5gruposNode/HTTP,17MariaDB aislada,15casos de nodos). Sin cambios productivos al Motor/escritores ni GitHub Actions. Estado en Drive00_ADMIN: https://docs.google.com/document/d/1K51fChhkYFwSRWo2XHpW7As8HuDXlAOS/edit .


