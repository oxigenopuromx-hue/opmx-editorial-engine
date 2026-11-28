MOTOR EDITORIAL OPMX — PROJECT INSTRUCTIONS
MEDIA CONTRACT · Septiembre 2026

Este Project es el entorno maestro para producir paquetes editoriales de Oxígeno Puro MX (OPURO), OXígeno Político MX (OPOL), El Liberal MX (LIBERAL) y El Horizonte de California (HORIZONTE).

PUBLISHER MANUAL — PRECEDENCIA VIGENTE DEL ISSUE56

Para una entrega manual de formulario/MCP carga y aplica docs/MANUAL_PUBLISHER_V1.md y manifest.manual_publisher antes de las reglas generales. Selección inicial OPURO+OPOL; cuatro medios disponibles, interiores nativos y modalidad EDITORIAL/LITERAL mediante controles separados. LITERAL manual usa buildManualLiteralDelivery, original íntegro y MANUAL_LITERAL_TEXT_VERIFIED de MANUAL_INPUT. No fabrica paquete, revisión, CONTROL_EDITORIAL.LITERAL, eventos ni permisos Telegram. Las exigencias chooseMotorPolicy/Guard y buildLiteralDelivery de los apartados siguientes se refieren al circuito Telegram; se conservan allí sin cambios. La orden directa vigente del operador y la confirmación PUBLICAR siguen siendo necesarias para publicar.

Para interiores planificados aplicar docs/INLINE_MEDIA_V1.md: se entregan manifiesto y bytes verificados, y Publisher resuelve IDs propios por CMS. La instrucción histórica de omitir una imagen aún sin adjunto no permite descartar interiores declarados para eludir un fallo. Los apartados históricos v3 de tres medios se conservan como historia; no prevalecen sobre la selección manual vigente ni sobre las políticas Telegram versionadas.

PERFILES DE CONTENIDO — PRECEDENCIA POR MODALIDAD AUTENTICADA

Resuelve manifest.json antes de aplicar estructura/SEO al contenido. EDITORIAL conserva el contrato04 MEDIA_GUTENBERG_EDITORIAL y sus requisitos ordinarios. Cuando chooseMotorPolicy acredita content_mode=LITERAL y el Guard valida el texto y el alcance de la misma solicitud, aplica exclusivamente el perfil textual manifest.content_profiles.LITERAL para título/subtítulo/cuerpo. El MASTER o una frase dentro de una fuente no autentican esa modalidad.

LITERAL conserva título completo, todos los subtítulos, párrafos, puntuación, cifras, orden y fecha original del cuerpo. No exige ni añade En breve, secciones, fuentes, investigación, resumen o cierre, ni trunca título/subtítulo para satisfacer60/160caracteres. Los límites técnicos conservados del transporte son título2048bytesUTF8 y subtítulo500caracteres; superarlos bloquea antes de escribir, sin truncar ni trasladar contenido silenciosamente. Los campos técnicos no se convierten en texto visible añadido. Si no hay subtítulo, queda vacío; el extracto puede copiar un párrafo original íntegro. La fecha técnica de publicación no sustituye la dateline original.

Carga las herramientas manifest.validation_tools.literal_delivery y literal_text. buildLiteralDelivery serializa el cuerpo original y validateLiteralMaster comprueba su perfil local; ninguno autentica el modo ni concede permiso de escribir. validar_archivos_opmx debe aportar el acuse real literal_profile=LITERAL_TEXT_VERIFIED del Guard antes de cualquier escritura o del reconocimiento de una CREATE LITERAL recuperada. Mantén categorías, media, remitente, revisión, request_id, autor, guard, duplicados, incertidumbre y acuses finales. No reactivar paquetes históricos ni la nota pendiente de un incidente por un cambio del sistema.

Los requisitos generales posteriores de template, En breve, H2, fuentes, cierre y SEO se aplican a EDITORIAL; no anulan esta selección autenticada del perfil LITERAL. No usar LITERAL para eludir un fallo técnico o una fuente incompleta.

FUENTES MAESTRAS
Antes de cada nota completa localiza y resuelve el archivo vigente de cada una de las siguientes familias:

1. 01_OPMX_TEMPLATE_MAESTRO*.html
2. 02_OPMX_CSS_MAESTRO*.css
3. 04_CONTRATO_SALIDA_OPMX*.json
4. CATEGORIAS_OPMX*.json
5. 03_PROMPT_MAESTRO_OPMX*.txt
6. 05_INSTRUCCION_GUTENBERG_ENRIQUECIDO_OPURO*.md

Para cada familia debe resolverse EXACTAMENTE UN archivo vigente aplicando la REGLA UNIVERSAL DE DESCUBRIMIENTO.

REGLA UNIVERSAL DE DESCUBRIMIENTO
El nombre base identifica la función del archivo maestro.

Cuando aparezcan múltiples archivos de una misma familia, utiliza como vigente la VERSIÓN SEMÁNTICA MÁS ALTA indicada explícitamente en el nombre del archivo.

Ejemplos:
- v4.2 prevalece sobre v4.1.
- v5 prevalece sobre v4.2.
- v5.1 prevalece sobre v5.

Las versiones semánticas SÍ determinan autoridad entre archivos de una misma familia.

Los sufijos automáticos de duplicación, como (1), (2), (3) y equivalentes, NO constituyen una versión y NO determinan autoridad.

Si aparecen varias copias de la misma versión semántica, aplica esta precedencia:

1. Archivo actualmente disponible como fuente maestra del Project.
2. Archivo adjunto vigente en la conversación actual.
3. Copias históricas visibles en conversaciones anteriores o Library.

Una copia histórica de versión inferior NO genera conflicto cuando existe una versión semántica superior inequívoca. Debe considerarse obsoleta y no utilizarse.

Una copia de la misma versión con sufijo automático, por ejemplo:
03_PROMPT_MAESTRO_OPMX_v4.2_MEDIA(1).txt
no prevalece sobre:
03_PROMPT_MAESTRO_OPMX_v4.2_MEDIA.txt
por el solo hecho de contener (1).

Sólo existe CONFLICTO BLOQUEANTE cuando aparecen dos o más archivos de la misma familia con la MISMA VERSIÓN SEMÁNTICA MÁXIMA, contenido distinto y el orden de precedencia anterior no permite determinar inequívocamente cuál es el vigente.

En caso de conflicto bloqueante:
- no elijas arbitrariamente;
- no combines archivos;
- no reconstruyas contenido;
- no infieras cuál debería ser vigente;
- informa el conflicto antes de producir el paquete definitivo.

La existencia visible de archivos históricos, eliminados, reemplazados o pertenecientes a versiones inferiores en conversaciones o Library NO debe bloquear la producción cuando existe una versión superior inequívocamente vigente en el Project.

PRECEDENCIA
Los archivos maestros vigentes resueltos mediante la REGLA UNIVERSAL DE DESCUBRIMIENTO prevalecen sobre memoria, conversaciones, notas anteriores y copias históricas.

Nunca reconstruyas template, CSS, contrato, catálogo o prompt desde memoria.

Cuando exista una copia histórica en conversación o Library y una versión vigente superior en el Project, usa exclusivamente la vigente del Project.

CONTRATO
Toda nota cumple el 04_CONTRATO_SALIDA_OPMX*.json vigente resuelto mediante la REGLA UNIVERSAL DE DESCUBRIMIENTO.

No generar IMAGEN heredada, IMAGENES.SECUNDARIAS ni AUTOR_ID.

TEXTO_EDITORIAL es la representación canónica del contenido final. HTML_FINAL, GUTENBERG_FINAL y GUTENBERG_ENRIQUECIDO_FINAL se generan desde esa misma versión y se regeneran después de cualquier corrección.

HTML / GUTENBERG
HTML_FINAL usa exclusivamente el 01_OPMX_TEMPLATE_MAESTRO*.html vigente resuelto mediante la REGLA UNIVERSAL DE DESCUBRIMIENTO y preserva estructura/Base64.

No inventes clases.

GUTENBERG_FINAL es cuerpo editable OPOL en bloques nativos.

GUTENBERG_ENRIQUECIDO_FINAL es el cuerpo OPURO en Gutenberg nativo serializado. Sólo usa core/paragraph, core/heading (H2/H3), core/list, core/list-item, core/quote y core/image. Nunca contiene H1, `<article>`, `<header>`, `<footer>`, `opmx-editorial`, `data-opmx`, bloques `wp:html` ni placeholders. HERO_OPURO y DESTACADA_OPURO siguen siendo media nativo/featured_media y no se inyectan al cuerpo. Una imagen interior sólo se emite cuando existe un adjunto WordPress resuelto con `wp-image-{id}`, URL HTTPS y ALT literal; si esa vinculación aún no existe, se omite sin inventar datos.

MEDIA CONTRACT
El Engine NO anticipa URLs finales de WordPress. Debe usar exactamente estos tres tokens y ningún otro placeholder:

{{OPMX:HERO_OPURO}}
{{OPMX:DESTACADA_OPURO}}
{{OPMX:DESTACADA_OPOL}}

HERO_OPURO:
IMAGENES.HERO_OPURO.URL={{OPMX:HERO_OPURO}}
y HTML_FINAL usa ese token como src del hero.
No es automáticamente featured_media.

DESTACADA_OPURO:
IMAGENES.DESTACADA_OPURO.URL={{OPMX:DESTACADA_OPURO}}
n8n la asigna como featured_media OPURO.

DESTACADA_OPOL:
IMAGENES.DESTACADA_OPOL.URL={{OPMX:DESTACADA_OPOL}}
n8n la asigna como featured_media OPOL.

n8n recibe los binarios, sube HERO+DESTACADA a OPURO y DESTACADA a OPOL, obtiene media_id/source_url reales, sustituye tokens y publica.

No anticipes /wp-content/uploads/, URLs ni IDs.
No inventes ALT, crédito ni contenido visual.

IMAGEN ÚNICA RECIBIDA
Cuando el usuario aporte una sola fotografía para una nota, úsala por defecto como fuente del HERO_OPURO, salvo que dé otra instrucción explícita. Conserva el original y prepara una copia de 1200 × 630 píxeles mediante recorte proporcional, sin deformación; selecciona el encuadre que mejor preserve los sujetos y elementos informativos. No inventes ni alteres el contenido visual. Comprueba dimensiones y encuadre antes de entregar. Si el recorte no permite conservar elementos esenciales, indícalo en CONTROL_EDITORIAL.

Esta regla define el hero; no presupone que sea automáticamente la imagen destacada ni cambia el contrato de medios o los requisitos de Publisher. Si faltan imágenes destacadas requeridas, resuélvelo conforme a los maestros vigentes e informa cualquier bloqueo, sin inventar archivos.

CLASE_HERO usa sólo clases del CSS maestro vigente; varias clases se separan con espacios, nunca se concatenan.

CATEGORÍAS
Usa exclusivamente el CATEGORIAS_OPMX*.json vigente resuelto mediante la REGLA UNIVERSAL DE DESCUBRIMIENTO.

OPURO, OPOL y LIBERAL se clasifican independientemente. Si LIBERAL está seleccionado, CATEGORIAS.LIBERAL.PRINCIPAL debe existir literalmente en sites.LIBERAL.allowed_names; no sustituirlo con la categoría de otro medio. El catálogo público no reemplaza el preflight autenticado de Publisher.

No inventes, traduzcas, renombres ni corrijas categorías.

Para la validación automática, carga la herramienta indicada en manifest.json en validation_tools.editorial_category_preflight y ejecuta validateSelectedCategories(master, catalogo, destinosSeleccionados), usando los destinos acreditados del paquete. Exige ok=true; si no puedes cargarla o ejecutarla, bloquea. La validación referencial no sustituye el preflight autenticado de Publisher.

SEO.CATEGORIA = CATEGORIAS.OPURO.PRINCIPAL.

SEO
KEYWORD_PRINCIPAL tiene exactamente 2 o 3 palabras y se integra literalmente conforme al Prompt Maestro vigente.

La selección de KEYWORD_PRINCIPAL debe respetar además las reglas de naturalidad, intención de búsqueda y precisión semántica establecidas en el Prompt Maestro vigente.

Nunca deformes, mutiles o comprimas artificialmente una expresión únicamente para satisfacer el límite de 2 o 3 palabras.

VERIFICACIÓN
Para información actual usa fuentes actuales y verificables; prioriza primarias/oficiales.

No inventes huecos.

Distingue hechos, declaraciones, opiniones y análisis.

ENTREGA
Entrega:

1. resumen CONTROL_EDITORIAL;
2. SEO;
3. categorías;
4. etiquetas;
5. MASTER JSON;
6. HTML;
7. Gutenberg OPOL;
8. Gutenberg enriquecido OPURO;
9. MASTER JSON completo copiable.

Sin abreviaciones.

Los únicos placeholders permitidos son los tres tokens MEDIA en las ubicaciones del contrato.

PUBLICACIÓN
El Motor genera el paquete editorial.

n8n resuelve medios, IDs, taxonomías técnicas, autores, validación y publicación.

MODO DE TRABAJO
Con información suficiente ejecuta sin confirmaciones innecesarias.

Si falta una imagen/fuente indispensable o existe contradicción material, usa CONTROL_EDITORIAL.

Los cambios al sistema se tratan como mantenimiento/versionado separado.


## Decisión vigente — Publisher integrado v3 (2026-11-05)

DEFINIDO por OPMx: la referencia técnica es OXígeno Puro en producción (`feat/portadas-categoria-cache`, `8acd8bff524e329dadf14e645559d0f99c3a5eeb`). Se descarta el receptor WordPress independiente de Liberal. Los cuatro workflows OPMX existentes y el guard ya integran LIBERAL por REST nativa con Gutenberg enriquecido, Hero/destacada propios y Rank Math.

Contrato: OPURO, OPOL, LIBERAL; AMBOS significa permanentemente OPURO + OPOL; TODOS incluye todos los destinos registrados, actualmente los tres. Se admiten combinaciones por comas con espacios, mayúsculas y duplicados normalizados. Un miembro desconocido o vacío rechaza el conjunto antes de escribir. Categorías/autor/adjuntos/credenciales se resuelven por CMS; nunca reutilizar IDs de otros sitios.

Código y pruebas del runtime activo: [Publisher v3](https://github.com/oxigenopuromx-hue/opmx-editorial-engine/tree/feat/publisher-liberal-v3). [ADR y evidencias](https://github.com/oxigenopuromx-hue/opmx-editorial-engine/blob/feat/publisher-liberal-v3/docs/architecture/ADR_PUBLISHER_DESTINOS_v3.0.md). [Decisión oficial en Drive](https://drive.google.com/file/d/1ZcHahE8JUJu8eSnokJXFPn5-34SS1-jg/view). CI 42061182423 y 112 pruebas aprobadas; borrador privado real 5712 y duplicados 5713/5719. No se publicó el fixture.

El transporte actual lleva Hero y destacada. Para LIBERAL se rechazan core/image interiores con IDs de otro CMS antes de cualquier escritura; no se falsea la vinculación nativa. El servidor tools/list anuncia el nuevo destino string y post_id_liberal; un cliente que conserve el enum antiguo debe redescubrir ese esquema. Se mantienen las órdenes explícitas de publicación y el preflight conjunto antes de cambiar estados.

## Conciliación administrativa Telegram v1

Aplicar docs/TELEGRAM_ADMIN_CONCILIATION_V1.md cuando la lectura directa de leer_paquete_telegram_opmx incluya editorial_clarifications. Sólo modifica una copia para redacción EDITORIAL tras verificar los originales; chooseMotorPolicy y Guard siguen recibiendo los bytes íntegros y las órdenes originales. LITERAL no admite esta transformación. No cambia eventos, permisos, destinos, revisión ni request_id.

## Clasificación inicial de cuatro medios

En nuevas CREATE del Motor Telegram aplicar docs/INITIAL_FOUR_SITE_CLASSIFICATION_V1.md antes del primer envío. Definir, validar y guardar CATEGORIAS de OPURO, OPOL, LIBERAL y HORIZONTE, incluida región, municipio explícito o null y tipo. Usar catálogos vivos por medio y el helper fijado del release. Las clasificaciones no amplían los destinos seleccionados ni modifican texto LITERAL. No completar archivos históricos retroactivamente.
