# Conciliación administrativa Telegram — aceptación 28/11/2026

Estado: **ACTIVE_VERIFIED**. Guard PR33 integrado y desplegado por la integración Hostinger de `release/production`: `50cc3840c4b70a3d616c68a711324c7d3a1ce3e8`. Hostinger mostró **Se ha completado · Actual**, iniciado a las 13:01:08, hora de Ciudad de México. No se utilizó GitHub Actions ni se cambió el mecanismo de despliegue.

## Resultado disponible

Desde el chat privado de administración: `/conciliar tg_…` (identificador completo). Permite consultar paquetes de otra cuenta. Sólo si el gate acredita entrega ausente, intento QUEUED sin token, identidad y fuentes originales, suscripción única vigente, ausencia de reservas/efectos y escritores libres, ofrece `/conciliar reanudar …`. La confirmación caduca en cinco minutos, queda ligada a administrador/revisión/snapshot y se revalida bajo locks. Inserta una única entrega del evento original a la suscripción existente; no crea otra solicitud, Motor ni evento.

Si detecta una duplicación textual determinista, ofrece una confirmación separada `/conciliar texto …`. Registra una aclaración auditada y conserva el original íntegro y su hash. El Motor verifica el helper fijado a `3fe4d9cd007f9e12f2ddf9f3520c3e1cbb08c6b6` y aplica la aclaración sólo a la copia de redacción EDITORIAL. Después requiere una consulta nueva antes de reanudar. LITERAL y UPDATE conservan sus contratos. La aclaración no concede autoridad de publicación.

Cualquier entrega previa, intento reclamado/bloqueado, sesión abierta, reserva, efecto o resultado incierto impide la recuperación. No se restablecen SENT, FAILED, CANCELLED, PENDING, RETRY ni LEASED. Se mantienen imágenes interiores, selección de destinos y política predeterminada AMBOS (OPURO+OPOL).

## Versiones productivas

| Flujo | Versión activa | Nodos | SHA256 del grafo ejecutable |
|---|---|---:|---|
| Receptor Telegram OSi8AcnzLlI0csRu | b863e30a-0135-47d9-95f0-a58a839f73e1 | 68 | 304745a6bbb72c53ad6fe3ca02f806532862fd2974ed2423acb0003c4d77b3f8 |
| Publisher MCP bnzVMNkZuGO1GQCZ | 4210c85e-3122-4644-8adf-388b6cc9cc66 | 203 | e0ecea1c48fbd4b20c4a3438b08db1bb2e4b2d0c89dad046a28f4c96c6ce1e9d |

Grafos comparados con el builder reproducible antes de publicar. MCP sólo cambia el formateador del manifiesto privado; no se modifican las ramas de escritura ni los otros cinco escritores. Receptor conserva las credenciales existentes y agrupa la nueva rama con las rutas previas; sin advertencias de validación pendientes.

Motor único `6ae9095256948191b33f1e023fbfbf8b`: habilitado, prompt de 61,455 caracteres con los 60,107 anteriores intactos como sufijo. Se añadió exclusivamente el bloque de aclaraciones con helper fijado; mismos eventos `opmx.package.ready` y `opmx.package.preview`, cola `telegram-editorial`.

## Pruebas y lecturas productivas

- Guard: 22 pruebas unitarias y 42 grupos en MariaDB aislada. Ocho confirmaciones concurrentes produjeron una entrega y siete acuses idempotentes. Se probaron vencimiento, cambio de revisión/estado/hash, intento con token, evento distinto, integridad FILE/TEXT, cancelaciones, reservas y estados de entrega inmutables.
- Regresión de cola: 30 grupos en MariaDB aislada, lotes de 40 y ocho reparaciones concurrentes, callbacks simulados y cero escrituras CMS.
- Engine: seis pruebas del helper, incluida prohibición de transformación LITERAL, discrepancias de hash/rango y conservación de fuente.
- n8n 104998: nueve comprobaciones de los Code nodes reales en el sandbox nativo, con fixtures exclusivamente. Sin mensajes Telegram, llamadas a escritores o efectos CMS.
- n8n 105036: nueva API productiva consultó `tg_bfe7bbe2b833852fba26e5b1520922c552f14c9b`, revisión 8. `EXISTING_RESULT_CONFIRMED`, intento COMPLETED, fence RECONCILING, evento original `evt_0d1fd084af2bd18a3415968157cf20385b7f45bc970421ac`, solicitud original `tg_24dcfbe0f7fdadbbabcf6692677003f3fce2504ae7d41115c0c96a12a529ce68`. Lectura independiente CMS: OPURO 11359 `publish`; recibo durable y aviso Telegram SENT. Una suscripción activa. Sin comando de reanudación ni modificación alguna.
- n8n 105038: el operador existente que no es administrador recibió HTTP403 `ADMINISTRATOR_REQUIRED`, sin datos del paquete.
- n8n 105040: el duplicado auténtico Bodega `tg_ef7373285e6eb4c28841241e2e2d58cec179a376`, revisión 8, continúa CANCELLED, intento REVOKED, fence RECOVERY_FENCED. `PACKAGE_NOT_READY`, sin confirmación ni modificación.
- n8n 105034: `RUNTIME_OBSERVED`, seis versiones coincidentes, sin escritores running/waiting/new. Este resultado no se usa como permiso ni como prueba de terminación del Motor.
- n8n 105031: una suscripción ACTIVE vigente, 392 entregas SENT, `backlog.missingDeliveries=0`. Es un corte, no un contador permanente.
- Lectura real adicional mediante Archivos/MCP: `PACKAGE_FOUND`, r8, cinco materiales conservados y `publisher_result=WRITER_RESULT_CONFIRMED`. Sin aclaraciones nuevas, el campo opcional se omite y el contrato anterior se conserva.

La primera consulta 105018 ocurrió mientras Hostinger compilaba y obtuvo el 404 esperado de la versión anterior; no se consideró aceptación. 105023 ya respondió desde el nuevo Guard durante la pausa; 105036 repitió la aceptación con el Motor habilitado y la suscripción vigente.

Las utilidades `41kQE94ZJVfarH2n`, `5CVS0VFjjSGv075b` y `ZZdhdsbQ1Lc9YvJq` quedaron inactivas. La primera volvió a sus dos nodos y parámetros originales; las otras no fueron modificadas. No se amplió acceso MySQL ni se cambiaron credenciales o red.

## Alcance de la aceptación

Las mutaciones de conciliación se probaron en MariaDB aislada y el código real de n8n. La aceptación productiva fue estrictamente de sólo lectura sobre paquetes auténticos ya resueltos. No se fabricaron mensajes/recepciones Telegram, eventos, solicitudes, suscripciones, tokens o capacidades; no se ejecutó reanudación ni aclaración en esos paquetes. No se envió un mensaje Telegram de prueba en nombre del usuario. Los posts originales siguen intactos.

Guía: [TELEGRAM_ADMIN_CONCILIATION_V1.md](../../TELEGRAM_ADMIN_CONCILIATION_V1.md). Datos estructurados: [acceptance.json](acceptance.json). Código: [Guard PR33](https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/33). Contrato y helper: [Engine PR71](https://github.com/oxigenopuromx-hue/opmx-editorial-engine/pull/71).
