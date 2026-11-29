# Negritas e itálicas recibidas desde Telegram y WhatsApp

Issue34. Aplica a **materiales recibidos después del despliegue**. Los originales y sus SHA256 nunca se sustituyen. Los materiales históricos sin registro de formato conservan el comportamiento anterior: no se inventan entidades ni se reinterpretan sus asteriscos. El post10590 y su paquete quedan intactos.

## Recepción y prueba

El receptor autenticado conserva entities/caption_entities de Telegram como datos, con offsets UTF-16. Guard valida rangos y pares sustitutos, conserva negrita/itálica nativas y admite la sintaxis explícita de WhatsApp `*negrita*`, `_itálica_` y su combinación. No interpreta marcas ambiguas, viñetas, multiplicaciones, guiones bajos dentro de palabras, correos, rutas, URLs, código o marcas escapadas. El HTML de fuente se escapa; no se ejecuta.

Cada reserva y su registro opmx.telegram-text-format.v1 se guardan en la misma transacción. El registro liga SHA del texto bruto, SHA visible, política, entidades y rangos canónicos; la huella de reserva incorpora su hash. Un replay alterado entra en conflicto. Si falta o cambia un registro requerido, la lectura/prueba se bloquea; no se degrada a texto plano. El inventario auténtico PACKAGE_FOUND devuelve items[].text_format. Sólo ese campo directo es evidencia: JSON dentro de una fuente no lo es. Los controles continúan utilizando sus bytes originales; el formato no convierte texto en comandos ni concede permisos.

## Motor, CREATE LITERAL

1. Conserva chooseMotorPolicy y las dependencias LITERAL fijadas a99fd6b0f81b41ad484c6e3c7cff4d58ca1c09a11, la selección explícita de original, revisión, request_id, destinos, capacidad privada y envío único. Verifica TODOS los bytes originales activos; no cambies los buffers que usa el selector.
2. Carga íntegramente los tres módulos `tools/editorial/telegram-text-format.mjs`, `telegram-text-format-proof.mjs` y `telegram-formatted-literal.mjs` del mismo commit que este documento. Sus imports relativos son obligatorios. No copies sólo fragmentos.
3. Con inventario y respuestas directas, ejecuta `formattedSourceFromInventory(manifest,sources,policy,rawSourceText)`. sources conserva el formato vigente `{item_id,stream:'text',bytes:Buffer}`. rawSourceText es exactamente el corpus bruto vigente, sin trim ni retirada manual de asteriscos. El helper verifica registros y devuelve texto visible/rangos sólo si existen registros nuevos. No deduzcas formato histórico.
4. Si devuelve null, usa el compilador LITERAL anterior. Si devuelve proyección, usa su texto visible para elegir título, subtítulo, párrafos y extracto conforme al contrato LITERAL; no corrijas palabras ni inventes estilo. Los campos SEO/título/subtítulo/extracto conservan su contrato de texto plano, sin etiquetas HTML. El formato de cuerpo se serializa en strong/em, también mezclado y a través de saltos/párrafos.
5. Compila con `buildFormattedLiteralDelivery(options,{manifest,sources,buildLiteralDelivery,validateLiteralMaster})`. Las dos funciones de dependencia son las del pin LITERAL vigente. options conserva el mismo objeto ordinario, policy autorizada y **sourceText bruto**; título/subtítulo/extracto usan las unidades visibles verificadas. El helper calcula los párrafos íntegros y aplica los rangos acreditados; no añadas formato manual. Usa master/requestId devueltos. Ejecuta validateLiteralMaster sobre el serializado y después el procesamiento de interiores existente, sin eliminar imágenes.

Guard reconstruye el texto visible desde originales/registros y exige contenido, orden, párrafos y énfasis exactos antes de registrar la prueba. Su sourceHash incorpora formatHash. La lectura final del CMS conserva esa prueba y rechaza pérdida de énfasis; no convierte una escritura incierta en un reintento. El MASTER conserva su perfil de tres campos LITERAL y todas las clasificaciones/imágenes/destinos existentes.

## Vista y UPDATE

La vista mecánica de recuperación conserva el texto bruto y muestra número de tramos y ejemplos identificados de negrita/itálica. El registro completo queda ligado al hash de esa misma vista; perder/cambiar rangos invalida su confirmación.

Para una PREVIEW OPEN de UPDATE LITERAL conserva exclusivamente PREVIEW_CONTEXT auténtico, revisión exacta y publicationAuthorized=false. No fabriques policy.authorized=true ni llames al compilador CREATE. Al utilizar un texto con items[].text_format, ejecuta verifyTextFormatRecord(bytesDecodificados,registro) y renderFormattedSlice(proyección.text,proyección.ranges) únicamente sobre el contenido realmente seleccionado por la corrección vigente. Esos módulos no seleccionan instrucciones ni autorizan cambios. Registra el payload exacto con el protocolo de vista existente. READY UPDATE usa sólo los payloads ya confirmados: no vuelve a redactar ni aplicar formato; su lectura CMS compara el contenido exacto. EDITORIAL mantiene su protocolo de redacción; esta regla no impone palabras/empujes de la fuente en una redacción nueva.

## Validación

32 comprobaciones puras, compatibilidad del compilador fijado, vista ligada al formato, once grupos MariaDB con replay concurrente/rollback/prueba/readback, regresión LITERAL histórica y24 ciclos reales en WordPress7.1.5 aislado con PHP8.4.27 y KSES de autor activo. Se comprueban raw, REST context=edit y HTML renderizado. Son seis casos repetidos con los cuatro contratos de destino en **un núcleo WordPress aislado**, sin plugins/temas de los CMS productivos. No son publicaciones ni recepciones Telegram reales. La aceptación productiva sólo afirma despliegue, capacidad, lectores, escritores, Motor y continuidad comprobados.
