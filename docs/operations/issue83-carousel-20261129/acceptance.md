# Carrusel opcional Telegram — despliegue y entrega real verificados

Fechas locales: despliegue 29/11/2026; conciliación documental 30/11/2026, America/Mexico_City. Dirección ordenó completar la integración tras la revisión de estado. Seguimiento: issue #83. El despliegue y una entrega real Telegram → ZIP están acreditados. Esto no aprueba editorialmente el carrusel para redes.

## Versiones efectivas

| Componente | Versión / evidencia |
|---|---|
| Guard PR #43 | Integrado en release/production: f929b2e87ccb307ad7eab9180bdb45f3715d8b09; head revisado d179f6c864f3bb7d0652a2e67a2d9cc8e92b460d; base a0a11276ab38a59364eac22b2a8b1e6e255409d8 |
| Hostinger | Despliegue 01a22aae-a995-73a3-bc7b-988086f97533 completado; rama release/production, Node 24.x; commit efectivo f929b2e8 |
| Carousel Engine | 0e11ed4d59deef4415f675208f539d5b25b60117, v0.1.0; no se modificó |
| MCP bnzVMNkZuGO1GQCZ | Activo 16c72797-c70c-4cf4-9924-dfd741765948, 230 nodos; fingerprint da07762d1e45280937c98f7e2eb9892b906e3e2be2cab3e6c31c5595c041b883 |
| Receptor OSi8AcnzLlI0csRu | Activo 1bdc0103-12cf-4fef-96c4-f5be3013163e, 83 nodos; fingerprint f03d1a5efb202ae20a1ee15584cef44ce10c313c06bedb522a39b5344dc63207 |
| Motor existente | 6ae9095256948191b33f1e023fbfbf8b activo, sin crear otra automatización; tres eventos comprobados en UI |
| Diagnóstico manual | v8wp9zbZv9KxTL9y, inactivo, proyecto personal OXÍGENO PURO, raíz sin carpeta; sólo lecturas autenticadas, sin Telegram ni CMS |

Se comprobaron también los otros cinco escritores del manifiesto coordinado: sus versiones y fingerprints coincidían; no se modificaron. No se usó GitHub Actions.

## Secuencia realizada

1. Recuperados del SHA de PR #43 los 540 archivos del repositorio; cada archivo se cotejó por hash Git. Recuperado Carousel Engine en su SHA fijado.
2. Recuperados motor y ocho fuentes originales; Chromium se descargó de Drive y conservó SHA256 3cfc2bd00d1bafcf8a68dc74c9c92bb7150ddc8d26ade948a776316e1cec4f14. No se desactivó aislamiento.
3. Comprobación previa: cero ejecuciones n8n running/waiting/new. Pausa temporal del mismo Motor, integración del PR y despliegue automático de Hostinger.
4. Lectura autenticada de Guard confirmó CAROUSEL_HEALTH, defaultEnabled=false, marca OPURO y commit del motor correcto.
5. Activado MCP exacto; refrescado el catálogo de OPMX Publisher — Archivos desde su configuración.
6. Antepuesto docs/carousel-motor-prefix.txt con GUARD_CAROUSEL_COMMIT sustituido por f929b2e87ccb307ad7eab9180bdb45f3715d8b09. Lectura posterior confirmó igualdad exacta del sufijo original del prompt y ausencia del marcador. No se alteraron los selectores anteriores.
7. Actualizada la misma tarea con la lista completa: opmx.package.preview, opmx.package.ready y opmx.carousel.ready, cola telegram-editorial. Reactivado el Motor; se verificaron los tres eventos en UI y una suscripción de carrusel activa y no expirada.
8. La reactivación sustituyó el ID de la suscripción PREVIEW. El diagnóstico detectó el pin anterior STOPPED; se actualizó únicamente OPMX_PREVIEW_SUBSCRIPTION_ID en Hostinger al nuevo ID autenticado sub_d5963382b23b6a11e8e139caee2bc2e0ecf12dabe2e3feb9. Hostinger confirmó reinicio y la lectura posterior devolvió configuredActive=true. No se debilitó la comprobación del ID exacto.
9. Activado el receptor al final. Lecturas n8n confirmaron versiones activas iguales a los borradores inspeccionados.
10. La ficha actualizada de la app mostró gestionar_carrusel_telegram_opmx, leer_foto_carrusel_telegram_opmx y entregar_carrusel_telegram_opmx, además del evento nuevo. El catálogo de esta ejecución abierta puede conservar su snapshot anterior; no equivale al catálogo actualizado observado.

## Verificación reproducida

- npm run test:carousel: 7/7 pruebas aprobadas.
- npm test: sintaxis de 146 módulos y regresiones de cancelación/receptor/alcance LITERAL aprobadas.
- Adapter real: tres fotografías sintéticas en tres láminas 1080×1350 y PDF, con Layout Guard, unshare y bwrap intactos; inspección de composición de la salida.
- npm run test:carousel:zip: 2/2 aprobadas sobre ese ZIP, incluyendo corrupción, rutas, duplicados, copys y fotos.
- MariaDB 10.11.18 aislada: 19/19 grupos aprobados; ocho scanners y claims concurrentes; callback simulado; persistencia, envío único, incertidumbre y acuse tardío. Cero escrituras CMS. El runtime de esta nueva comprobación usa tablas de sistema mysql; se prepararon alias de nombres mariadb sólo en la copia temporal del runtime para el harness, sin modificar el repositorio ni ningún servidor productivo.
- Entorno de render: Python 3.12.14, Playwright 1.62.0, pypdf 6.21.4 y Pillow 13.0.0.
- Diagnósticos productivos de lectura: 110732 y 110749 comprobaron salud; 110750 detectó el pin PREVIEW anterior; 110751 confirmó salud del carrusel, una suscripción activa y configuredActive=true tras conciliar el pin.
- En estas lecturas no existían trabajos ni entregas de carrusel. No se fabricaron recepciones, eventos, órdenes, notas, acuses ni entregas reales.

Las 52 pruebas de Carousel Engine pertenecen a su QA integrado previo; no se presentan como una nueva ejecución de esa suite completa en este despliegue.

## Comportamiento disponible

- Cada /nuevo empieza con carrusel apagado. /carrusel OPURO lo solicita; /carrusel no lo retira antes de /listo.
- /carrusel tg_… OPURO solicita desde nota final archivada y recibo PUBLISH auténtico, sin volver a publicar en CMS.
- Otras identidades de marca siguen sin habilitarse. Destinos web independientes; AMBOS por defecto.
- Entrega privada pendiente de revisión humana: PNG, PDF, especificacion.json, revision.json, copys-redes.txt, opmx-origen.json y nota-publicada.json.
- No publica en redes. Un fallo del carrusel no revierte ni repite Publisher. DELIVERING/DELIVERY_UNCERTAIN no se reinician ni se reenvían automáticamente.

## Aceptación técnica real — documentada 30/11/2026

La orden auténtica sobre una nota existente produjo el job car_d9008a40ed40ecf2592b310fee9b09b75ea6f6d66431e4f1, paquete tg_9a0cffc0c6bb8047ce58b442dc12693b05aa9f0f, revisión 23. Guard devuelve CAROUSEL_DELIVERED y telegramMessageId 7405. El ZIP adjuntado después por Dirección coincide con el SHA256 durable 384851e2bff275e5441cf9aa77ad0a2d8a7ad7c6492a9933f6d2b53d3c69a74a. Una nueva lectura autenticada el 30/11 confirmó los mismos valores, webWritesAuthorized=false y retryPublication=false.

La revisión del ZIP comprobó 13 archivos, 7 PNG de 1080×1350, PDF de 7 páginas, diez secciones de copys y las tres fotografías originales elegibles. Integridad CRC/hashes y contrato oficial verificados contra el contexto auténtico; inspeccionadas las siete láminas. La ejecución registrada del Motor también informa el mismo job, revisión, mensaje y hash. No se volvió a reclamar ni entregar ese trabajo durante la revisión.

El pendiente de transporte para #83 queda acreditado. Separar el cierre técnico de la aprobación editorial: se observaron etiquetas internas, créditos provisionales visibles, composición desequilibrada y copys poco diferenciados. Las correcciones editoriales y el encargo visual se registran en [editorial-review-20261130.md](editorial-review-20261130.md). Esta evidencia no afirma que el carrusel ya esté aprobado para redes ni que las correcciones posteriores se hayan probado en otra entrega real.

## Continuidad y reversión

Guía: docs/TELEGRAM_CAROUSEL_V1.md y Guard/docs/TELEGRAM_CAROUSEL_V1.md en el commit integrado. Plantilla del Motor: Guard/docs/carousel-motor-prefix.txt. No depender de archivos temporales de este chat.

Antes de cualquier reversión coordinar el manifiesto Guard con la versión de MCP; anteriores: Guard a0a11276ab38a59364eac22b2a8b1e6e255409d8, MCP cbbcf026-e5e9-4442-83ab-56d355e1e17d y receptor b4659aef-0c5d-4b86-a273-4ea2209b3a2a. Preservar tablas, ZIP, jobs, fuentes e historial. Si se pausa/reactiva o sustituye una suscripción, volver a comprobar el pin PREVIEW exacto; nunca dar por hecho que ACTIVE en otra fila basta.

