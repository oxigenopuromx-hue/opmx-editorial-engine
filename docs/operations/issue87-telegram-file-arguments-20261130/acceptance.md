# Publisher Telegram — diagnóstico incorrecto de duplicado, issue87
Fecha local: 30/11/2026, America/Mexico_City.

## Resultado
La nota de Rigoberto Chacón/Ometepec no apareció en la búsqueda CMS autenticada. El error registrado del último intento fue rechazo de argumentos en preflight, no una comprobación que acreditase una nota duplicada. La corrección de construcción de argumentos e instrucciones ya está aplicada y verificada en el Motor. El intento bloqueado no se reanudó automáticamente.

## Caso y evidencia
Paquete tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899; destino OPURO; modo LITERAL. El seguimiento contiene dos intentos en revisiones16 y20, ambos con DIAG|DRAFT_FAILED|REQUEST_CONFLICT|0. La revisión20 continúa READY con decisión CREATE LITERAL OPURO confirmada y diez materiales activos. Request_id original: tg_dde77733198d2e79bb10326b1d54de3908fee90f70d25ac00ea6ba806f56b415.

La ejecución Motor d45f6aa4-aa48-832a-a61c-32e91bbca346 registró INVALID_ARGUMENT en validar_archivos_opmx por controles manuales incompatibles, seguida de ATTEMPT_BLOCKED. Informó que no reconoció la decisión ni llamó a Publisher. El resultado registrado no conserva los argumentos completos; por ello no se afirma cuál de los tres campos manuales concretos se envió ni se fabrica una traza de excepción.

Pruebas independientes:
- n8n112950: endpoint Guard /v1/telegram/reconciliation/observe con paquete/revisión20 auténticos; RECONCILIATION_VERIFIED, OPURO BLOCKED, writeAuthorized=false y rollback obligatorio. No abrió sesión ni otorgó capacidad.
- n8n112964: GET autenticado a CMS OPURO, búsqueda Rigoberto Chacón, estados publish,draft,pending,future,private,trash, per_page100. HTTP200, total0, body vacío. La ausencia en esta búsqueda no es un permiso de publicar; se conserva el gate real de duplicados.
- El conector WordPress devolvió HTML en lugar de JSON; se usó la consulta GET con la credencial existente del Publisher, sin leer secretos ni cambiar permisos/firewall.
- El diagnóstico manual inactivo v8wp9zbZv9KxTL9y se reutilizó temporalmente para lecturas; después se restauraron exactamente sus tres nodos y conexiones originales, incluida su consulta previa. No se alteraron los flujos productivos.

## Causa y corrección
El clasificador MCP instalado considera Telegram cualquier request_id tg_ seguido de64hex. Rechaza la presencia de destinos, modo_contenido o texto_literal, aunque sus valores coincidan con la decisión. Esos controles pertenecen al formulario manual. Su mensaje -32602 no demuestra una reserva, duplicación ni publicación.

Código nuevo: tools/telegram/publisher-file-arguments.mjs. Construye únicamente los argumentos Telegram tras el selector auténtico, valida la identidad canónica, destinos versionados, modo del escritor y rutas absolutas. Omite los tres controles manuales; nunca omite la prueba literal ni autoriza escribir. publicar_borradores_opmx conserva su ruta independiente de IDs originales.

Instrucciones nuevas: docs/telegram-file-arguments-motor-prefix.txt y docs/TELEGRAM_FILE_ARGUMENTS_V1.md. REQUEST_CONFLICT exige evidencia real de conflicto; el rechazo de parámetros usa, a falta de un código acreditado más específico, VALIDATION_FAILURE_UNSPECIFIED36 y deja la causa precisa en Work. No se reintenta automáticamente un intento bloqueado o respuesta incierta.

Pin de código/instrucciones aplicado: 48609ef576674ea80c6de77b02c289ba249567b1. Sólo se actualizó prompt de la misma automatización 6ae9095256948191b33f1e023fbfbf8b; sigue activa. Lectura posterior exacta:80648caracteres, con el prompt anterior de78093caracteres íntegro al retirar únicamente el bloque agregado. No se solicitaron cambios de triggers, horario, pausa o reactivación; los demás campos retornados coinciden. Carrusel, READY/PREVIEW y pins anteriores se conservan.

## Pruebas ejecutadas
Ocho grupos locales aprobados, cero fallos y cero omisiones:
1. Separación LITERAL/EDITORIAL de los controles del formulario.
2. Las15selecciones de destinos.
3. TODOS histórico sin ampliación.
4. Deriva de request_id, revisión, destino, permisos y modo.
5. Rechazo de campos manuales/confirmación inyectados.
6. Confirmar PUBLICAR sólo en el escritor autorizado.
7. Rutas nativas y Hero opcional únicamente para OPOL solo.
8. Clasificador activo exacto en VM sin red: tres operaciones válidas sin controles manuales y nueve rechazos con contaminación manual.

Sintaxis del módulo comprobada. No se usó GitHub Actions ni se ejecutó una publicación de prueba. La prueba de integración es opcional cuando se reproduce sin disponer del archivo local del clasificador y debe declararse omitida en ese caso.

## Continuación
La corrección está aplicada; falta una aceptación real posterior. La revisión20 sigue bloqueada y no se modifica por esta actualización. Para continuar por el bot, usar /abrir tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899, /listo y la nueva confirmación que entregue el bot. No reenviar materiales ni crear otro paquete para esquivar el bloqueo. Una recuperación administrativa de la misma revisión necesita la orden explícita correspondiente y todos los controles existentes.

No se llamó a recuperar/iniciar/reconocer/publicar/finalizar ni a avisos Telegram durante este diagnóstico. No se eliminaron recibos, reservas, originales o historial. No se afirma que la nota ya se haya publicado.

## Registro y reversión
GitHub: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/pull/88
Seguimiento: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/87
Evidencias: evidence.json y motor-proof.json junto a este archivo.
Drive: registro respaldado en 00_ADMIN del proyecto, junto a los incidentes operativos existentes.

Para revertir instrucciones, quitar sólo el bloque CONTRATO DE ARCHIVOS TELEGRAM #87 comparando antes el prompt vigente y después su igualdad con el resto conservado. No restaurar a ciegas un prompt antiguo, modificar suscripciones o pausar el Motor. El backend no cambió y no requiere una reversión para esta corrección.

