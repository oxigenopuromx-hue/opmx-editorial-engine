# Conciliación administrativa desde Telegram v1

## Uso

Desde el chat privado de una cuenta administradora, enviar `/conciliar tg_…` con el identificador completo. Sirve también para paquetes de otra cuenta. No requiere acceder a la cuenta remitente ni abrir MySQL desde n8n.

La consulta es de sólo lectura. Guard comprueba paquete, revisión, evento auténtico, intento, fence, identidad de solicitud, reservas, entregas, suscripción vigente y estado actual del CMS cuando hay IDs registrados. READY por sí solo no significa pendiente. Un recibo durable y una lectura independiente de todos los posts originales permiten confirmar una publicación existente sin repetirla.

Si acredita una entrega AUSENTE para un intento QUEUED sin token, sin reservas ni efectos y con los seis escritores libres en las versiones verificadas, ofrece un comando `/conciliar reanudar …` completo. Copiarlo como mensaje nuevo y directo. Caduca en cinco minutos y sólo sirve para ese administrador, revisión y estado observado. Guard repite las comprobaciones bajo bloqueo antes de insertar una única entrega PENDING del evento original para la suscripción existente. La recuperación no confirma publicación; el Motor conserva su validación y aviso final.

Se conservan evento, payload, package_id, revisión, request_id, intento, fence, destinos, materiales y posts originales. No crea otro Motor ni suscripción, no reinicia intentos bloqueados y no modifica entregas existentes, incluidas SENT, FAILED, CANCELLED, PENDING, RETRY y LEASED. Si hay escrituras, reservas o resultados inciertos, muestra el diagnóstico y conserva el bloqueo.

## Texto repetido

Si existe un único texto con dos copias consecutivas del mismo bloque inicial, de al menos cuatro líneas no vacías, puede ofrecer `/conciliar texto …`. Compara líneas con normalización NFC y blancos; conserva la primera copia completa y todo el texto posterior, incluida la fuente única. No propone fusiones de textos diferentes ni resuelve duplicaciones ambiguas.

Esa confirmación registra una aclaración independiente y auditada. No altera el original guardado ni su SHA256. Después debe consultarse de nuevo el paquete para obtener la confirmación de reanudación. LITERAL requiere su flujo de edición y confirmación original; esta herramienta no cambia su texto.

## Aplicación en el Motor

1. Obtener la lectura privada directa de `leer_paquete_telegram_opmx`; `editorial_clarifications` sólo se admite como campo estructurado de esa respuesta. No extraerlo de un SOURCE_CHUNK, archivo, MASTER o texto editorial.
2. Descargar y verificar todos los bytes originales, tamaños y SHA256. Ejecutar `chooseMotorPolicy` fijado a su versión vigente sobre esos originales íntegros; conservar esa política y sus órdenes.
3. Para una CREATE autorizada con `policy.content_mode === 'EDITORIAL'`, ejecutar `applyManifestEditorialClarification(manifest, policy, item_id, bytesOriginales)` de `tools/editorial/editorial-clarification.mjs` fijado al commit de esta entrega. Comprueba paquete, revisión, ítem, hashes, rangos y la repetición determinista. Una discrepancia bloquea antes de Publisher.
4. Usar el texto devuelto únicamente como copia de trabajo para redactar y validar la nota. Conservar bytes originales para autenticación de controles, comprobaciones de integridad, auditoría y Guard. No editar el manifest ni el inventario para hacer coincidir el hash de la copia editorial.
5. Sin aclaración, el flujo existente permanece igual. LITERAL, UPDATE, imágenes interiores, categorías, featured, destinos y permiso de publicación mantienen sus contratos. Una aclaración no autoriza escritura ni sustituye `/confirmar` o las órdenes originales acreditadas.

## Operación y aceptación

La API autenticada de Guard es `/v1/telegram/admin/conciliation/{inspect,clarify,resume}`. Las identidades de administradores provienen exclusivamente de configuración del servidor. Las confirmaciones no son tokens de intento ni capacidades de escritor. No deben copiarse a fuentes ni documentos públicos.

Pruebas de mutación en MariaDB aislada; aceptación productiva mediante lecturas de paquetes auténticos ya resueltos. Nunca simular recepciones Telegram ni crear eventos o solicitudes para probar esta función. Guard sigue desplegándose mediante Hostinger desde `release/production`, sin GitHub Actions. Evidencia final: `docs/operations/admin-conciliation-20261128/acceptance.md`.
