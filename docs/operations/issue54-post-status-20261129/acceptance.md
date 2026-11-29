# Issue54 — despliegue y aceptación técnica

Estado: **DEPLOYED_WITH_PERMISSION_LIMITATION**. La ruta está activa. Permanece abierto el permiso de papelera para notas de otro autor en El Liberal y la primera transición real confirmada por un operador. No se fabricaron mensajes, confirmaciones, recepciones, eventos o capacidades Telegram para aceptarla.

## Entrega

- Guard PR35 integrado: `eed65fa9fe06e24a7a5fa5be5d7f99bc868d7bd1`. Hostinger mostró Se ha completado, release/production, inicio03:09CDMX del29/11, duración14s. Conserva la integración Git automática y Node24.x. Sin GitHub Actions.
- Receptor único OSi8AcnzLlI0csRu: versión activa `e1799bfa-236c-4453-95a0-84b392164348`,78nodos. Conserva los68anteriores salvo el parser ampliado; diez nodos nuevos gestionan estado. La comparación independiente del draft confirmó todos los parámetros, credenciales y conexiones esperados antes de publicar.
- Transporte determinista plLPWEEqNC8jVj1H: `95ab409b-f772-42af-8433-a319a836e6a6`,80nodos. Webhook privado del Guard y entrada interna limitada al receptor existente. No es Motor, suscripción ni consumidor de eventos.
- Los seis escritores y el prompt del único Motor permanecen sin cambios. Motor habilitado,63,340caracteres. No se reabrió ni reemitió ningún paquete histórico.

## Verificación

Seis pruebas locales unitarias/HTTP y63grupos en MariaDB11.8.9 aislada, con doce consumidores concurrentes por transición y cuarenta cambios simulados, sin CMS real. Cubren estados publish/draft/pending/private/future/trash en los cuatro sitios, replay, caducidad, cambio de versión, permiso, cancelación, resultado incierto, conciliación, otro UPDATE pendiente, escritores activos y lectura histórica frente al estado actual. Pasó npm test y sintaxis del arranque.

n8n108717 ejecutó32comprobaciones del código nativo y sus proyecciones con cuatro lecturas CMS reales:108711/108712/108714/108713. Se leyeron OPURO11433 publish, OPOL4260 publish, LIBERAL620 draft y HORIZONTE163 trash. No se modificaron esas notas. La prueba de runtime108715 terminó success; el retorno completo con grafos supera el límite de respuesta del conector. La validación completa del retorno se acreditó posteriormente dentro de Guard mediante health, no mediante la mera marca success.

El ensayo de revalidación108729 encontró la redirección308 a /api/revalidate/. Se corrigió al URL canónico sin habilitar redirecciones de credenciales. n8n108732 obtuvo200 y revalidated=true, tres tags y dos rutas, sobre una clave de caché técnica sin crear notas ni modificar CMS. Se reutilizó la credencial existente; no se leyó ni se copió su secreto.

n8n108737 consultó el Guard productivo: STATUS_SERVICE_READY, cuatro medios, editores configurados, tabla nueva con cero operaciones y writerRuntimeVerifiedIdle=true. Esa comprobación compara las seis versiones y grafos reales y verifica la ausencia de escritores activos; no autoriza publicaciones ni acredita terminación de un Motor.

n8n108740 comprobó una suscripción ACTIVE vigente,408entregas SENT y backlog.missingDeliveries=0. Son contadores de este corte.

n8n108741 leyó permisos efectivos de los cuatro CMS. OPURO usuario4 editor, OPOL usuario3 editor y HORIZONTE usuario4 ehc_editor tienen edit_others_posts y delete_others_posts. LIBERAL usuario2 author tiene edit_others_posts y delete_published_posts, pero no delete_others_posts; las notas institucionales observadas usan autor3. Se conservó esa configuración. No se cambió el autor para permitir DELETE.

La utilidad41kQE94ZJVfarH2n se restauró a sus dos nodos, parámetros y conexiones originales, inactiva, después de cada ensayo. El transporte definitivo conserva almacenamiento de ejecuciones deshabilitado. Cero cambios de estado CMS reales, publicaciones nuevas, mensajes o eventos de prueba en esta aceptación.

## Límite pendiente

El Liberal necesita una autorización administrativa específica para añadir delete_others_posts a su cuenta de servicio. La API no tiene ese permiso y la ruta informa el rechazo; los demás medios conservan sus permisos actuales. El issue54 no se cierra como completamente aceptado mientras falte este punto. La primera operación real sigue el comando, revisión y confirmación normales del operador.

Guía: [TELEGRAM_POST_STATUS_V1.md](../../TELEGRAM_POST_STATUS_V1.md). Código y builders: [Guard PR35](https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/35).
