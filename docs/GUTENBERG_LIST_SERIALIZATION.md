# Serialización de listas Gutenberg en el Motor

El HTML maestro define la plantilla de archivo. El Motor arma por separado `GUTENBERG_FINAL` y `GUTENBERG_ENRIQUECIDO_FINAL` a partir del texto editorial aprobado. Una lista sin atributos abre con `<!-- wp:list -->`. Cada elemento conserva sus delimitadores nativos `wp:list-item`. Las clases, atributos JSON, etiquetas y texto quedan intactos.

Para CREATE EDITORIAL autenticado, ejecuta `canonicalizeEditorialMasterListDelimiters(master)` de `tools/editorial/gutenberg-block-delimiters.mjs` tras terminar las dos representaciones y antes de serializar el MASTER y llamar a Publisher. Serializa, valida y entrega esa misma copia. El módulo no selecciona modo, destino ni solicitud. No se aplica a LITERAL ni UPDATE.

En Calakmul rev. 9 la ejecución 129632 recibió el espacio adicional en ambos campos del MASTER en el primer nodo del escritor. La representación HTML maestra no contiene ese delimitador. El readback OPOL pasó los otros campos y quedó separado del MASTER por un solo espacio que WordPress eliminó. Las evidencias no identifican la instrucción concreta o concatenación del Motor que produjo ese carácter.

Los cuatro validadores aceptan la equivalencia direccional de esa única apertura en cuerpos EDITORIAL ya autorizados o históricos. Sigue siendo necesaria la coincidencia exacta del resto del contenido. Se preservan las verificaciones de media, taxonomía, portada, presentación y texto LITERAL.
