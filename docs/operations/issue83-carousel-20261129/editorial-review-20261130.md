# Carrusel Telegram — correcciones editoriales y continuidad
Fecha local: 30/11/2026, America/Mexico_City.

## Resultado
La entrega real está comprobada. Publisher incorpora ahora instrucciones de preparación editorial revisadas y verificadas por lectura posterior del Motor. Las modificaciones de composición y tratamiento visual del crédito ausente se entregan a Carousel Engineering mediante un prompt para Dirección; no se ha invocado otro chat ni modificado el motor.

## Evidencia del caso real
Job car_d9008a40ed40ecf2592b310fee9b09b75ea6f6d66431e4f1; paquete tg_9a0cffc0c6bb8047ce58b442dc12693b05aa9f0f; revisión 23; CAROUSEL_DELIVERED; mensaje Telegram 7405. SHA256 del ZIP recibido por Dirección y del acuse durable: 384851e2bff275e5441cf9aa77ad0a2d8a7ad7c6492a9933f6d2b53d3c69a74a.

El examen anterior del ZIP verificó CRC, hashes, contrato, 13 archivos, 7 PNG 1080×1350, PDF de 7 páginas, tres fotos originales y diez copys. Se inspeccionaron todas las láminas. El 30/11 se volvió a consultar el trabajo en modo lectura y conservaba exactamente el estado, revisión, mensaje y hash anteriores; no se volvió a descargar/renderizar el ZIP en esta modificación. La ejecución registrada del Motor coincide. El cierre técnico de #83 se separa de aprobación editorial.

## Cambios de Publisher
- Atribuciones públicas comprensibles, sin imprimir referencias al Motor o al proceso. Se permite reformular el nombre público de una fuente sólo en EDITORIAL y con emisor acreditado. No altera MASTER archivado ni fragmentos LITERAL.
- Guion según información y fotos, sin número fijo de láminas ni advertencias rutinarias como relleno. Reservas materiales y distinción aspirante/designado se conservan.
- Diez copys con estructuras y focos propios, URLs completas y atribuciones. Sin prometer video o enlace en biografía.
- Revisión visual de equilibrio y continuidad además del Layout Guard. No se presenta esta instrucción como un nuevo detector automático.
- Créditos desconocidos siguen sin inventarse. El texto provisional visible del motor actual es una limitación pendiente de Engineering, no una corrección ya aplicada.

Código/versiones: Guard PR44 integrado en release/production, commit dde367c29841ff26a1ff8f12a64389ac9fe73bc2; candidato a1dd68594f2f8b6d393fafc885c2258b3c99b65f. Diff limitado a tres archivos docs. Adapter, servidor, contratos y workflows no cambian. Carousel Engine permanece fijado a 0e11ed4d59deef4415f675208f539d5b25b60117.

## Comprobaciones de esta modificación
- Plantilla integrada recuperada de su commit y cotejada contra la revisada.
- Pasos 1–5, 8 y 10 de la plantilla conservados exactamente; sólo cabecera y preparación/revisión editoriales cambiaron.
- Actualización sólo del prompt en la automatización existente 6ae9095256948191b33f1e023fbfbf8b. No se enviaron campos de pausa, horario ni triggers: la capacidad de actualización preserva las suscripciones al omitir triggers.
- Lectura posterior: prompt exacto de 78093 caracteres; sufijo original READY/PREVIEW de 68568 caracteres idéntico. Motor activo; ID, título, horario, modo, conversación, zona y selección de entorno iguales.
- Nueva plantilla con referencia Guard sustituida por dde367c29841ff26a1ff8f12a64389ac9fe73bc2, sin marcador pendiente.
- Muestra de copys revisada contra el MASTER auténtico y la nota pública accesible: diez secciones distintas, diez URLs completas, X de 208 caracteres brutos. Esa medida no se presenta como validación general de reglas de plataformas.
- No se ejecutaron pruebas de render o DB en esta modificación documental; las suites del despliegue anterior se conservan como antecedentes. No se usó GitHub Actions.
- No se solicitó reiniciar ni reenviar ningún trabajo, no se llamó Publisher ni se publicó en redes. Guard conserva su canal habitual Hostinger/release/production; no se afirma un nuevo despliegue de backend por esta edición documental.

Evidencias mecánicas sin secretos: [motor-proof.json](motor-proof.json) y [verification-checks.json](verification-checks.json).

## Materiales
- [Política editorial](../../TELEGRAM_CAROUSEL_EDITORIAL_V1.md).
- [Prompt para Engineering](engineering-handoff-20261130.md).
- [Copys de referencia corregidos](ian-copys-editorial-20261130.txt), pendientes de revisión humana y separados del ZIP original ya entregado.
- PR Guard: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/44
- Drive QA, prompt: https://docs.google.com/document/d/1fHjSuA31lbi1IFOqqVoTjc0U8HeQ-8aK/edit?usp=drivesdk&ouid=103983095815262426041&rtpof=true&sd=true
- Drive Production, copys: https://drive.google.com/file/d/1IU0TBaLPtggzSTuYmodryYywhJocnTxg/view?usp=drivesdk

## Pendientes y reversión
Seguimiento separado: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/85
1. Engineering: composición de láminas 3/5/6, evaluación de cinco láminas, créditos ausentes y QA visual, con candidato y comparación antes/después.
2. Revisar compatibilidad antes de cambiar el pin del motor en Publisher.
3. Verificar el efecto de las nuevas instrucciones en una nueva solicitud auténtica; esta modificación no acredita una segunda entrega real ni un carrusel regenerado.

Reversión editorial: sustituir exclusivamente el bloque del carrusel por Guard/docs/carousel-motor-prefix.txt@f929b2e87ccb307ad7eab9180bdb45f3715d8b09, con su marcador sustituido por ese mismo SHA. Conservar íntegramente el resto del prompt, la tarea activa y sus suscripciones; no pausar/reactivar para revertir un texto. Cotejar el prompt vigente antes de editar y el sufijo después, para no borrar cambios concurrentes. No tocar trabajos, recibos, fuentes ni ZIP.

