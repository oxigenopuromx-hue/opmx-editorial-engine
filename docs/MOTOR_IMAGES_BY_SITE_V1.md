# Hero y Destacada por medio

Esta extensión se usa en CREATE, con la decisión ya autenticada, cuando estén instalados Guard y los dos workflows de Publisher de la misma entrega. Aplica a EDITORIAL y LITERAL. La etiqueta va en la primera línea del caption del archivo de Telegram. Desde el 21 de diciembre de 2026 admite barra inicial opcional, mayúsculas/minúsculas indistintas y separadores por coma, espacio, tabulación, dos puntos (tras el rol) o punto y coma. También acepta Featured como sinónimo de Destacada. Las líneas siguientes son leyenda/crédito, no órdenes. No se modifica el caption original ni su SHA; se interpreta sólo para la selección.

| Caption | Asignación |
| --- | --- |
| `Hero,OPURO`, `/hero OPURO`, `/hero,OPURO`, `hero: OPURO` | Hero de OXígeno Puro |
| `Hero,OPURO,OPOL`, `/hero OPURO OPOL` | La misma Hero para los dos medios |
| `Hero,TODOS` | Hero común para todos los destinos autorizados |
| `Destacada,LIBERAL,HORIZONTE` | La misma fuente de Destacada para esos dos medios |
| `Thumbnail,HORIZONTE`, `/destacada HORIZONTE`, `featured: HORIZONTE` | También es una etiqueta de Destacada |

La mención explícita del medio precede a `TODOS`, y `TODOS` precede a una etiqueta de rol sin destino. Dos fotos que compiten con la misma prioridad para un rol y medio requieren aclaración. En paquetes con etiquetas por medio, si falta Hero se usa la primera foto sin etiqueta de rol como respaldo. Una foto etiquetada para otro medio se reserva para el destino indicado. Si falta Destacada para un medio, se genera de su Hero. Las fotos sin rol que sobran siguen como interiores. En paquetes sin etiquetas por medio, ejecuta el algoritmo previo (también reconoce /hero, /destacada y /thumbnail sin destino). Las etiquetas deben ocupar toda la primera línea. Un destino desconocido, repetido, un miembro vacío o una combinación de TODOS con otro destino se rechazan con IMAGE_DESTINATIONS_INVALID; no se adivinan medios. Un pie ordinario como «Hero: una fotografía de archivo» sigue siendo prosa. La selección nunca añade destinos ni activa una publicación.

1. No detectes etiquetas por una expresión regular independiente que exija coma. Ejecuta `parseSiteImageCaption`/ `selectSiteImageRoles` para todos los captions de fotos autenticadas en CREATE. Usa `selection.scoped` para decidir el circuito. Recupera los captions del inventario autenticado y verifica los bytes y SHA256 de los originales. Ejecuta `selectSiteImageRoles(images, policy.destinations)` de `site-image-roles.mjs`. Los captions seleccionan fotos. Los medios se eligen con la política autenticada.
2. Para cada combinación única de foto y rol, inspecciona la fuente y aplica orientación y JPEG reales con el procedimiento de [imágenes del Motor](./MOTOR_IMAGES_V1.md). Conserva la Hero sin recortar. Encuadra cada Destacada a 1200×630 sin estirar, verifica la copia preparada y conserva el crédito aportado.
3. Conserva los campos editoriales y el texto LITERAL íntegros. Prepara los interiores con el procedimiento normal. Llama `prepareSiteMediaDelivery({master,images,policy,prepared})` con cada JPEG final como `{itemId,role,bytes,metadata:{alt,title,caption,credit,description}}`. Los roles de `prepared` se escriben como `hero` y `featured`. Pasa el MASTER y el par binario de salida `heroBytes / featuredBytes` a los mismos campos de archivo nativos de validar_archivos_opmx y del escritor. No vuelvas a construir la asignación entre validación y escritura.
4. Usa el mismo request ID y procedimiento de publicación. El informe muestra los IDs nativos por medio, el identificador de la foto de origen y si la Destacada se derivó de la Hero. Los resultados inciertos conservan los mismos IDs para conciliación.

Hasta ocho copias distintas de Hero/Destacada, además de las interiores dentro de los límites de tamaño vigentes. El MASTER combinado conserva el máximo de 40 MiB y el archivo durable el máximo de 45 MiB. Una publicación adicional usa el par base archivado y conserva las variantes de la publicación original.

