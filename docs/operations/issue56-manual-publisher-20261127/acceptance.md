# Publisher manual #56 — aceptación productiva

Implementación autorizada expresamente por Dirección en este chat: actualizar el circuito manual con varias fotos, modo literal y selector de plataformas, con OPURO y OPOL predeterminados. La decisión anterior de diferir #56 quedó sustituida por esa orden. #62 y #55 se habían comprobado cerrados; no se reimplementaron ni se reabrieron paquetes del handoff.

## Resultado instalado

Formulario y MCP Archivos admiten OPURO, OPOL, LIBERAL y HORIZONTE. Plataformas inicia con OPURO+OPOL; modalidad inicia EDITORIAL y permite LITERAL con original separado. El MASTER no elige controles ni fabrica autoridad Telegram. Fotos interiores conserva manifiesto, bytes y SHA256 de #62, hasta16; se asignan por hash y se serializan con IDs propios de cada CMS. Publicar sigue exigiendo la orden y confirmación vigentes. No se crean borradores en destinos no seleccionados.

Guía vigente: ../../MANUAL_PUBLISHER_V1.md. manifest.json y PROJECT_INSTRUCTIONS.md separan este contrato de las políticas Telegram históricas. tools/editorial/manual-delivery.mjs permite compilar texto literal manual sin inventar paquetes/revisiones. El prompt del Motor permanece intacto.

## Release comprobado

Guard PR30 instaló el circuito y PR31 corrigió el consolidador final manual de cuatro sitios. Commit productivo definitivo:51d07f16b8f3701190403dae58105ac835eadf47 en release/production. Hostinger mostró Se ha completado/Actual para ese commit mediante su integración existente con GitHub. Sin GitHub Actions ni cambio de despliegue.

| Flujo | Versión activa | Nodos |
|---|---|---:|
| MCP bnzVMNkZuGO1GQCZ | 1923f060-0f2d-4cf0-abf0-3c10c626353e |203|
| Shared 4o7K5TmKc7joScqB |76d0a895-a53f-4c7d-b2e0-8e1a31438e81|287|
| Formulario Mt7ts2EGPbyaTC2o |04ea731f-181c-47e0-9794-2e922aca40b9|66|

Cada grafo completo se comparó con el builder reproducible y el manifiesto fijado. Los otros tres escritores y el receptor Telegram permanecen en sus versiones previas. n8n104596 obtuvo HTTP200/RUNTIME_OBSERVED a2026-11-28T17:54:23.226Z, versionsMatch=true y noActiveN8nWriters=true para los seis escritores. Esa observación sólo leyó el alcance auténtico de Albanese del handoff; no reemitió su evento ni autorizó recuperación.

## Pruebas y conciliación real

- 126 pruebas Guard: las15 selecciones, dos modalidades,0/1/2 interiores, conservación de controles, texto y políticas Telegram, hashes negativos, preflight vivo simulado, resultados parciales/ausentes y los cuatro IDs del consolidador. 104 pruebas Engine, incluido compilador manual y regresión literal existente.
- QA nativo103232:12 comprobaciones de Code/Crypto y manejo de binarios, sin escrituras CMS. Se corrigieron los errores de los ensayos103228/103229 antes del primer release.
- Formulario real104352/Shared104353: LITERAL, cuatro medios, Publicar desmarcado, dos interiores cargados en orden inverso. Los cuatro CMS crearon y verificaron borradores. El cierre falló por un fallback de consolidación todavía de tres sitios. No se reenvió la solicitud opmx_community_execution_104352 ni se duplicaron sus notas.
- Readback independiente104357/104360 confirmó título y contenido exactos, metadata y dos core/image nativos por sitio. El nuevo consolidador se ejecutó en n8n104360 con esos resultados auténticos y devolvió SUCCESS con los cuatro IDs.
- Después del release final, formulario104496/Shared104497: selección HORIZONTE exclusivamente, modo LITERAL, dos interiores. SUCCESS/DRAFT con HORIZONTE169 y los otros medios SKIPPED. El navegador mostró Borrador completado con solicitud e ID correctos.104596 leyó de nuevo el contenido exacto y las dos fotos y confirmó el retiro a trash. Ningún post se publicó como ensayo.

| Borrador técnico inicial | ID | Estado final observado |
|---|---:|---|
| OPURO |11341|trash|
| OPOL |4248|trash|
| LIBERAL |620|draft privado|
| HORIZONTE |163|trash|

LIBERAL620 permanece como borrador técnico privado: su CMS negó DELETE con rest_cannot_delete. No se ampliaron permisos, no se borraron medios permanentemente y no se modificaron notas editoriales. El primer ensayo de retiro por POST status=trash fue rechazado sin efectos; se utilizó el endpoint DELETE nativo. Esta salvedad de limpieza no afecta la creación/publicación manual instalada. No se hizo publicación pública de prueba; las ramas PUBLICAR conservan preflight conjunto, órdenes explícitas y conciliación sin reenvío.

La utilidad41kQE94ZJVfarH2n rechazó inicialmente la llamada directa a Shared103271/103272 por la lista de callers: no llegó a ejecutar el escritor. Se preservó ese control y las pruebas de escritura se hicieron mediante el formulario autorizado. Al terminar,41kQE94ZJVfarH2n quedó restaurada a sus dos nodos originales e inactiva, igual que5CVS0VFjjSGv075b yZZdhdsbQ1Lc9YvJq. No quedó otro Motor, suscripción ni workflow temporal.

## Continuidad Telegram

Se pausó y reanudó la misma automatización6ae9095256948191b33f1e023fbfbf8b para cada corte coordinado, sin cambiar sus60107caracteres de instrucciones, eventos ni destinatarios. Está habilitada. Tras la reanudación,104491 confirmó una suscripción ACTIVE vigente,389 entregas SENT y backlog.missingDeliveries=0. Son valores del corte, no constantes futuras. Shared104454 confirmó además el procesamiento efectivo de una entrega Telegram AMBOS con resultado durable de borradores; no se presentó una mera habilitación como procesamiento.

No se reprocesaron los paquetes resueltos del handoff ni se cancelaron otros históricos del issue28. Ante el fallo final manual se conciliaron los IDs creados; no se reinició la solicitud. La evidencia estructurada adjunta conserva versiones, huellas, ejecuciones y resultados sin tokens/capacidades ni secretos.
