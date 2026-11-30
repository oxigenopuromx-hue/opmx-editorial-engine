# Carrusel opcional desde Telegram — v1

Orden de Dirección: 29/11/2026. Seguimiento: Engine issue83.

## Uso

| Contexto | Comando | Resultado |
|---|---|---|
| Dentro de `/nuevo` | `/carrusel OPURO` | Solicita un carrusel de la nota final, después del recibo confirmado de publicación y archivo completo. |
| Dentro de `/nuevo`, antes de `/listo` | `/carrusel no` | Desactiva el carrusel. |
| Nota ya publicada | `/carrusel tg_… OPURO` | Solicita el carrusel desde la revisión final archivada; si ya existe, consulta su estado. |
| Paquete abierto/cerrado | `/estado` | Muestra la configuración o el trabajo de carrusel. |

Predeterminado: **apagado**, en cada paquete nuevo. Marca disponible: **OPURO**.
OPOL/LIBERAL/HORIZONTE se rechazan con un aviso explícito; no se reutiliza la
identidad OPURO. Los destinos web se eligen por separado y conservan AMBOS
(OPURO+OPOL) por defecto. No se genera el carrusel de un borrador sin un recibo
PUBLISH posterior. Una sesión de `/abrir` no hereda la opción de una nota nueva.

La solicitud de una nota existente necesita un archivo completo y un recibo
Publisher auténtico de esa revisión. Si existe una revisión posterior sin un
archivo final correspondiente, se detiene con
`CAROUSEL_NEWER_REVISION_REQUIRES_ARCHIVE`, conservando el contenido anterior.
Esta versión no reconstruye silenciosamente MASTER a partir de una actualización
ni inventa una recepción, confirmación o publicación.

## Separación y persistencia

Guard conserva elecciones autenticadas, trabajos, evento original de carrusel,
entregas al Motor y ZIP en tablas `opmx_carousel_*_v1`. La clave incluye paquete,
revisión, marca, manifiesto de origen y versión del renderizador. Un comando
repetido conserva el mismo trabajo. Las elecciones usan receipt de Telegram y
message_id monotónico; fuentes, captions, reenvíos, respuestas y mensajes
editados no pueden habilitarlo.

El worker sólo observa archivos completos + recibos PUBLISH; no escribe en CMS,
no restablece eventos READY ni intentos y no cambia request_id o posts. Un
trabajo de carrusel nunca utiliza el token del intento editorial. El registro
de la elección incrementa la revisión del paquete abierto para vincular el
control con el cierre posterior, conservando materiales e historial.

Estados: QUEUED → RUNNING → STAGED → DELIVERING → DELIVERED. FAILED conserva
diagnóstico. DELIVERY_UNCERTAIN impide repetir el envío. Un acuse tardío exacto
del transporte puede conciliarlo a DELIVERED. Un envío abandonado más de cinco
minutos se marca incierto; no se concede otro automáticamente.

Se conserva **la única automatización Motor**; se añade el evento genuino
`opmx.carousel.ready` a sus dos triggers existentes. READY/PREVIEW conservan
sus tablas, eventos, identidad y contratos. El evento de carrusel contiene sólo
cola, job_id, paquete y revisión. Sólo el propietario configurado del Motor
puede registrar su suscripción de carrusel y debe superar el callback firmado.
No se crea otra automatización ni se simula un evento READY publicado.

## Ejecución y entrega

Preparación editorial vigente desde 30/11/2026: [atribuciones públicas, guion, créditos y copys](TELEGRAM_CAROUSEL_EDITORIAL_V1.md). La plantilla del Motor incorpora estas instrucciones; no cambian el renderizador ni los escritores. Las mejoras visuales del motor se tramitan por separado con Carousel Engineering.

Carousel Engine permanece intacto en
`oxigenopuromx-hue/opmx-carousel-engine@0e11ed4d59deef4415f675208f539d5b25b60117`.
Se aplica su guía operativa, Layout Guard, aislamiento y hashes originales.
El adapter `tools/telegram/carousel-runner.py` añade procedencia al ZIP de revisión.

El Motor recupera el MASTER archivado, Hero e interiores por fragmentos con
SHA256. Deduplica bytes idénticos; excluye la destacada derivada. El renderizador
admite hasta 16 láminas, 32 fotos; este contrato de archivo admite Hero+16
interiores, una o dos fotos completas por lámina. Fotos mayores a 8MB se detienen
con PHOTO_LIMIT; nunca se cambia el original para eludir el límite. En LITERAL,
el artículo del ZIP permanece íntegro; los textos de las láminas deben usar
fragmentos literales completos y conservar título, nombres, cifras y atribuciones.

El ZIP contiene PNG 1080×1350, PDF, `especificacion.json`, `revision.json`,
`copys-redes.txt`, `opmx-origen.json` y `nota-publicada.json`. Los copys incluyen
redes y WhatsApp canal/grupo; URLs completas verificadas, sin inventar enlaces.
Cada entrega sigue **pendiente de revisión humana** y no publica en redes.

MCP expone gestionar_carrusel_telegram_opmx, leer_foto_carrusel_telegram_opmx y
entregar_carrusel_telegram_opmx. El último usa archivo nativo, sin URL libre ni
destinatario suministrado por el modelo. n8n descarga sólo hosts autorizados
de archivos de OpenAI, sin redirecciones. Guard valida ZIP sin extraerlo ni
ejecutarlo: límites, rutas, encabezados, tipos, CRC, hashes, fotos, origen,
copys y manifiesto. Máximo: ZIP20MB, expansión64MB, 22 entradas, retención
durable bajo cuota512MB. No hay limpieza o ampliación automática de cuota.

Tras guardar el ZIP, Guard concede un único envío al destinatario registrado.
n8n manda ese mismo binario como documento, conserva message_id/file_id y
registra el resultado. Si se perdió la respuesta, se conserva el archivo y se
concilia antes de cualquier reenvío. No se reintenta una publicación web.

## Pruebas reproducibles

`npm run test:carousel` incluye fixtures completos comprimidos del receptor y
MCP previos; no depende del chat anterior. Verifica comandos, aislamiento de
fuentes, contratos nativos, autenticación HTTP y preservación de escritores.

Recuperar scripts/motor/fonts/Chromium desde el commit y Drive indicados en la
guía oficial; comprobar SHA256 antes de ejecutar. Entorno probado: Python3.12.14,
Playwright1.62.0, pypdf6.21.4, Pillow13.0.0, unshare+bwrap. Nunca desactivar
aislamiento ni cambiar versiones para hacer pasar una prueba.

```sh
python tests/carousel/render-fixture.py --root /tmp/carousel-fixture --scripts /ruta/scripts --motor /ruta/motor --browser /ruta/chromium.zip
OPMX_CAROUSEL_TEST_CONTEXT=/tmp/carousel-fixture/context.json OPMX_CAROUSEL_TEST_ZIP=/tmp/carousel-fixture/output/carrusel_revision.zip npm run test:carousel:zip
python tests/carousel/run-isolated.py --mariadbd /ruta/usr/sbin/mariadbd --basedir /ruta/usr --libs /ruta/usr/lib/x86_64-linux-gnu --fixture /tmp/carousel-fixture
```

La MariaDB temporal sólo escucha localhost, sin Unix socket, en un puerto
33000–33999. El harness crea/borrar su base de prueba y termina su proceso.
Pruebas con ocho scanners/claims concurrentes y callbacks simulados, sin CMS.
Los acuses de Telegram de las pruebas son fixtures aislados, no evidencias
productivas. Los exports completos/importables están comprimidos en
`workflows/telegram/OPMX_CAROUSEL_RECEIVER_v1_REFERENCE.json.gz.b64` y
`workflows/publisher/OPMX_CAROUSEL_MCP_v1_REFERENCE.json.gz.b64` (Base64→gzip→JSON).
Son referencias de revisión; no importar sobre producción sin comprobar pins.

## Despliegue y aceptación

**Sin GitHub Actions.** Antes de subir ramas se comprobó que Actions estaba
habilitado en Guard y Engine y se desactivó desde sus ajustes; ambas pantallas
confirmaron `Actions policy updated` y `Disable actions`. No se ejecutó un
workflow de Actions. Guard mantiene Hostinger→release/production.

Los borradores n8n se leen de vuelta y su fingerprint se coordina con
writer-release-manifest.mjs. El Receiver se habilita al final, después de Guard,
MCP, registro del evento en el mismo Motor y comprobación de herramientas.
`docs/carousel-motor-prefix.txt` es una plantilla: sustituir
`{{GUARD_CAROUSEL_COMMIT}}` por el SHA integrado, anteponer al prompt vigente y
comprobar que su sufijo original siga idéntico y no quede ningún marcador.
No anunciar aceptación Telegram→ZIP hasta observar una orden auténtica y el
documento entregado con registro durable. Código local, validación de nodos o
un Motor habilitado no prueban esa entrega.

Rollback: restaurar las versiones anteriores exactas del receptor y MCP y su
manifiesto Guard coordinado; preservar tablas, ZIP, trabajos y acuses. No
restablecer DELIVERING/DELIVERED/DELIVERY_UNCERTAIN ni republicar notas.

## Estado instalado

Implementación desplegada el 29/11/2026. Entrega real comprobada: job car_d9008a40ed40ecf2592b310fee9b09b75ea6f6d66431e4f1, revisión 23, mensaje Telegram 7405. Sigue pendiente la aprobación editorial del carrusel. Versiones, comprobaciones y reversión: [registro operativo](operations/issue83-carousel-20261129/acceptance.md). Correcciones de preparación y encargo visual: [continuidad del 30/11](operations/issue83-carousel-20261129/editorial-review-20261130.md).

