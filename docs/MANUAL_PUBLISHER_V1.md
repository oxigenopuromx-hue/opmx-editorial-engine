# Publisher manual vigente — cuatro medios

Esta ruta se usa desde el formulario o MCP Archivos con una orden directa en el chat actual. No procesa paquetes Telegram ni sustituye sus políticas versionadas. La aceptación instalada se registra en docs/operations/issue56-manual-publisher-20261127/acceptance.md. Los archivos históricos de workflows no se importan sobre producción.

Formulario: https://n8n.oxigenopuro.com.mx/form/ba987d5b-3a4f-45e6-a999-18295203157d

## Selección y controles

Plataformas admite una o varias: OPURO, OPOL, LIBERAL y HORIZONTE. El valor inicial es OPURO y OPOL. MCP ofrece destinos como lista de esos nombres, con el mismo predeterminado. El destino string anterior se conserva para compatibilidad; si se suministran ambos deben coincidir. AMBOS=OPURO+OPOL, ACTIVOS=suma LIBERAL, TODOS=los cuatro. No crear borradores en medios que no se seleccionaron.

Modalidad inicia en EDITORIAL. LITERAL se elige por separado y exige Texto original íntegro; en MCP modo_contenido=LITERAL y texto_literal. Ni el contenido del MASTER, una frase en una fuente ni una bandera editorial eligen medios, modalidad o publicación. El formulario conserva su casilla Publicar: desmarcarla solicita borradores. En MCP preparar_borrador_opmx sólo crea borradores; publicar_nota_opmx exige la orden expresa y confirmar_publicacion=PUBLICAR. No publicar pruebas.

## Texto literal manual

Exigir texto pegado íntegro; no sustituirlo por una URL ni por un documento cuya reproducción completa no pueda comprobarse. La primera línea es el título completo. Conservar los subtítulos y cada párrafo, puntuación, cifras, orden y dateline. No añadir En breve, fuentes, investigación, resumen, cierre ni secciones. No truncar para SEO. Límites técnicos: título2048bytes UTF8 y subtítulo500caracteres; un exceso bloquea sin trasladar texto silenciosamente.

Para compilar, cargar tools/editorial/manual-delivery.mjs y su literal-text.mjs del mismo commit vigente. buildManualLiteralDelivery recibe baseMaster, requestId manual estable, sourceText, title, subtitle o subtitles, paragraphs y destinos opcionales. Devuelve master, requestId, destinos, destino, modo_contenido y texto_literal. Ejecuta comparación canónica del original y validación antes de guardar el archivo. Completar categorías, imágenes, etiquetas y datos técnicos con información comprobada; el helper sólo serializa texto y no autoriza escrituras.

No usar buildLiteralDelivery de Telegram para una entrega manual, ni inventar package_id, revisión, evento, CONTROL_EDITORIAL.LITERAL o capacidades Guard. El preflight manual devuelve MANUAL_LITERAL_TEXT_VERIFIED de MANUAL_INPUT; no equivale al acuse Telegram LITERAL_TEXT_VERIFIED. El servidor vuelve a comprobar el original separado antes de escribir.

## Imágenes

Aplicar docs/INLINE_MEDIA_V1.md y las reglas de roles de docs/MOTOR_IMAGES_V1.md. Una imagen se conserva como Hero original y se obtiene una destacada JPEG1200×630 con encuadre comprobado. Con varias imágenes, Hero identifica la principal y Thumbnail/Destacada la destacada. Las otras fotos pueden ir sin etiqueta. No convertir captions opcionales en texto visible sin autorización ni inventar créditos.

Inspeccionar fotos y preparar el cuerpo aprobado antes de decidir la posición de cada interior. prepareInlineMediaMaster de tools/editorial/inline-media-delivery.mjs acepta bytes originales reales; omitir itemId cuando no existe paquete. Genera IMAGENES.INTERIORES y MEDIA_ARCHIVOS. Hasta16 interiores,10MiB/archivo y25MiBtotal. afterParagraph0 es antes del primer párrafo; N positivo después del párrafo de nivel superior N.

En MCP el MASTER nativo lleva MEDIA_ARCHIVOS. En el formulario puede usarse ese mismo bundle o subir Fotos interiores con el manifiesto IMAGENES.INTERIORES del MASTER: cada original debe coincidir en SHA256, bytes y MIME; el orden y nombre de carga no asignan posiciones. No usar ambos transportes simultáneamente. Hero y destacada conservan sus campos independientes. No anticipar URLs/IDs WordPress ni reutilizar los de otro CMS. Publisher sube cada foto a cada medio seleccionado y serializa sus core/image nativos, verificando el contenido completo por readback.

## Categorías, identidad y resultados

Consultar consultar_categorias_editoriales_opmx en cada destino seleccionado y todas sus páginas. OPURO/OPOL/LIBERAL usan nombre e ID de la misma fila. HORIZONTE exige su catálogo y clasificación editorial actuales: PRINCIPAL=TEMA, REGION bcs/mexico/mundo, TIPO news/analysis/opinion; no traducir los slugs técnicos ni copiar IDs de otro CMS. El preflight vivo del servidor sigue siendo obligatorio.

Conservar request_id estable del mismo envío y, para publicar borradores existentes, slug e IDs originales de cada destino. No repetir escrituras ante un resultado parcial, una respuesta perdida o incertidumbre: conciliar por lectura. SUCCESS/DRAFT confirma los borradores; PUBLISHED y cms_verified acreditan el estado comunicado por CMS. No afirmar comprobación pública si figura NOT_CHECKED. No prometer un aviso Telegram para una entrega manual sin paquete.

No ampliar ni reabrir paquetes históricos al aplicar esta guía. #55 continúa su contrato propio de publicación posterior; no se crean borradores preventivos en todos los medios. Guard conserva Hostinger con release/production. No usar GitHub Actions.
