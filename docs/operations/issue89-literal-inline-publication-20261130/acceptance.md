# Publisher Ometepec — publicación y cierre conciliados

30 de noviembre de 2026, 18:51 h, Ciudad de México. Incidente #89.

## Resultado

La nota de Rigoberto Chacón quedó publicada en OPURO con el ID original **11450**:

https://oxigenopuro.com.mx/rigoberto-chacon-informe-gobierno-ometepec/

Se conservaron el paquete tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899, revisión23, el request original tg_3f9af59d5fa4932b2fe8364b75e6b8dc907adf97a5e75f32b31265a11876d6f8 y todos sus materiales. No se repitió CREATE ni se creó otra nota para resolver el conflicto.

## Causa comprobada

La corrección de argumentos Telegram #87 sí funcionó: la revisión23 superó FILES_VALIDATED, LITERAL_TEXT_VERIFIED y DECISION_ACKNOWLEDGED y creó el borrador11450. #87 se cerró con esa aceptación real.

El siguiente bloqueo era distinto: el gate de publicación LITERAL pasaba al parser de texto el cuerpo completo con los bloques core/image nativos. Ese parser rechaza imágenes por diseño. Se reprodujo el rechazo con el cuerpo CMS real; no se atribuye una excepción histórica concreta a n8n porque las ejecuciones productivas no guardan sus datos.

La conciliación autenticada113247 confirmó borrador11450, recibo DRAFT existente y cero reclamos de publicación. No había escritores activos. Una continuación anterior había sido rechazada antes de las escrituras de publicación. Después de corregir el gate, la continuación desde el mismo borrador y clave devolvió SUCCESS, PUBLISHED y telegram_writer_receipt=RECORDED.

## Correcciones desplegadas

- Guard PR45: diagnóstico de estados y acuses, sólo lectura y sin capacidades privadas.
- Guard PR46: comprueba el archivo original COMPLETE, prueba LITERAL, IDs nativos reportados del mismo request/destino, origen CMS, nombre vinculado al hash y posición/metadatos exactos de cada foto. Sólo retira esos bloques acreditados antes de volver a exigir el texto y formato originales. Corrige además el enrutamiento optativo del diagnóstico.
- Guard PR47: conciliación administrativa del intento ya publicado. Exige el recibo real PUBLISH de la solicitud original, runtime acreditado sin escritores y CMS coincidente; después registra auditoría y cierra la capacidad en la misma transacción. No reemite el token, no publica, no abre otra revisión y no afirma una entrega de Telegram inexistente.

Producción final: 737230561066ad59102d8cbf5ce9962c9cc8f62c, rama release/production, Hostinger. Sin GitHub Actions. Validación local: **34/34 pruebas**, con casos adversos de texto, formato, imágenes, autorización, recibos, runtime, CMS, rollback y COMMIT incierto.

## Evidencia final

- WordPress: publish, ID11450; título, contenido, extracto, autor, metadatos, categorías, etiquetas e imágenes idénticos al borrador verificado. Sólo cambió el estado.
- Hero11445, destacada11446 e interiores11447/11448/11449 conservados.
- Texto fuente LITERAL SHA256: feee06201aee1e065c232071207c35b65887edf0ea35a37c1cfe2f2e4aaf9d8e.
- Recibo PUBLISH: b8de43a6e984cfbd96c287e4e90f6c254dcdbeaab5b7a0b40bd9338da64adc94.
- Ejecución113278: PUBLISHED_ATTEMPT_SETTLED, intento COMPLETED, fence RECONCILING, aceptación COMPLETE, auditoría registrada y capacidad anterior retirada.
- Ejecución113281: FINAL_PUBLICATION_CONFIRMED, CMS y ledger coincidentes, escritores inactivos, snapshot consistente y ninguna autorización de escritura.
- Lectura pública HTTP200, título, URL canónica y las tres fotos interiores comprobados.
- Seguimiento: PUBLICATION_RECONCILED fila6404 y PROCESS_COMPLETE fila6405, correlacionadas con la clave original y verificadas por lectura posterior. Sustituyen el progreso pendiente de esta revisión.
- Diagnóstico temporal restaurado exactamente a sus tres nodos, parámetros y conexiones originales; permanece inactivo.

La confirmación final se entrega en este chat. El campo histórico telegram_notice conserva NOT_RECORDED: no se inventó un acuse ni se envió un mensaje por otra vía. Esto no resta validez al recibo PUBLISH ni al cierre administrativo comprobados.

## Continuidad

No reenviar, reabrir ni volver a publicar este paquete para resolver estos avisos. El estado READY del contenedor conserva el historial; el intento de procesamiento ya está COMPLETED. Futuras notas LITERAL con fotos interiores pasan por la comprobación corregida. No se modificó el motor del Carrusel ni su pin. Evidencia técnica redactada: evidence.json en este mismo directorio.
