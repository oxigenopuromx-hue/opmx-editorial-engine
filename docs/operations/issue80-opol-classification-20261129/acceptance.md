# Issue80 — clasificación OPOL y recuperación de cuera tamaulipeca

29/11/2026. **Resuelto, desplegado y aceptado con la publicación real original.** Guard PR41/42, commit `a0a11276ab38a59364eac22b2a8b1e6e255409d8`; integración Hostinger Git de release/production, sin GitHub Actions.

## Hallazgo y límites de causalidad

La categoría CULTURA/6 sí existe en el catálogo autenticado OPOL. El Motor reportó esa selección válida y terminó bloqueado a13:05:15UTC con MASTER_CATEGORY_INVALID_OPOL antes de WordPress. Su ejecución inicial duró14min55s. La entrega original de cola sí fue SENT y el intento sí comenzó; no fue una entrega perdida.

Se reprodujo una discrepancia real de contratos: el clasificador inicial acepta SECUNDARIA=null/SECUNDARIA_ID=null; buildOpolCategoryProof y los dos parsers de los perfiles editorial/LITERAL rechazaban ese caso. La captura del MASTER que rechazó el primer preflight no quedó durable: **no se afirma que sus valores fueran exactamente esos ni que esta sea una causalidad única demostrada de aquella ejecución**. La paginación exacta de producción se reprodujo en n8n109273:200,una página,21categorías; CULTURA/6 sin campos secundarios pasaba. La recuperación verificó que CULTURA/6 con ambos campos nulos supera ya el preflight y se publica con categoría6.

La corrección acepta null únicamente como ausencia del ID secundario; no acepta PRINCIPAL_ID nulo, cero, cadenas, ID huérfano/cruzado ni jerarquía incorrecta. La prueba real de catálogo, scope y solicitud siguen siendo obligatorias. category_diagnostic.reason distingue SCOPE/MASTER/CATALOG/PRINCIPAL/SECONDARY/CONTEXT. Se corrigieron también los metadatos del recibo estático para indicar la versión/hash del Shared realmente embebido.

Durante la preparación administrativa se reprodujo además FEATURED_POLICY_UNCONFIRMED: el helper5990b3a importaba un selector anterior a publish-ambos-v4. Engine PR81 conserva el helper y sus validaciones y publica sus imports con el selector existente del Motor99fd6b0, que sí reconoce v4. No se quitó ni falseó policy/destinations/authorized. Pin nuevo:199a32022f408e744311e22d52451913d171fc06.

## Liberación y pruebas

- MCP214 nodos: cbbcf026-e5e9-4442-83ab-56d355e1e17d, huella f90b5c67d43f01308c0e7def94ee98ab18c929d4810bf181e36769e954d050fe.
- Shared287 nodos: f2ab200e-1963-48eb-898f-3de60ce97ddf, huella e756848c5441d0748f10f04e41740c0da3c06e2a4b70f911bec1578b4e75956b. Otras cuatro versiones intactas; conexiones y credenciales intactas.
-28 pruebas sobre snapshots reales,8 del helper de destacada (incluye15selecciones),9 comprobaciones puras n8n109276 y sintaxis220módulos. Datos de prueba y patch exacto en Guard candidates/issue80 y tests/issue80. Ninguna prueba fabricó una recepción/confirmación ni escribió en CMS.
- Motor existente habilitado:68,568caracteres; los67,365 anteriores siguen íntegros, con prefijo de1,203. Se actualizó mediante update_subscription conservando READY y PREVIEW de telegram-editorial. No se creó otra automatización/suscripción. El pin exacto de preview siguió ACTIVE y coincidente (109472); no requirió cambiar Hostinger.

## Recuperación autorizada, sin nueva identidad

Paquete `tg_36db2967166facfe5578883d39ca5db7c8b6fa6c`, revisión16; request_id `tg_1c1b877ef8bdfe8e447f1f6658a7c49e5be11c8bd45ffe550f1b843d66850a39`; evento original `evt_ad5554d235656bf855bbbcdb2d7047ac02afce0ee339e6ad`. CREATE EDITORIAL, PUBLISH, AMBOS con la política original publish-ambos-v4. chooseMotorPolicy fijado verificó ANNOUNCED_DEFAULT_AND_DIRECT_CLOSE desde los controles auténticos /nuevo y /listo.

Lectura administrativa109299: BLOCKED/RECONCILING, cero reservas/targets/medios/claims/submissions/recibos y ningún resultado CMS. Se verificaron íntegramente textos, captions y18fragmentos de las cinco fotos, incluidos tamaño y SHA256; no se cambiaron fuentes. La Hero etiquetada siguió siendo ti_087e…; destacada1200×630 derivada de ella mediante cropFeatured y toEditorialJpeg fijados, foco(0.5,0.49), JPEG85. Las otras cuatro fotos conservaron bytes originales y posiciones2/4/7/10. No se inventaron créditos/pies.

El MASTER de la recuperación se recompiló desde esos originales; no se afirma identidad con el MASTER generado que falló y no estaba archivado. Sus cuatro clasificaciones se guardaron: OPURO Cultura/52, OPOL CULTURA/6, LIBERAL Cultura/9 y HORIZONTE cultura-e-identidad32/tema14/México3/municipio null/news. Esto no amplió AMBOS.

Preflight final: FILES_VALIDATED y Shared f2ab/hash60a4f845…; mismo request y archivos. La recuperación ordinaria se invocó **una vez**, en109424, mediante el endpoint administrativo existente. La capacidad nunca pasó a archivos/mensajes: quedó sólo en memoria de una ejecución temporal de la utilidad41k, con saveManual=false, saveDataSuccess=none, saveDataError=none y saveExecutionProgress=false, sin nodo Wait persistente. El controlador sólo leyó el recibo y cerró ese mismo intento cuando acreditó ambos CMS; no contiene escritores CMS y no reenvía publicaciones. Su ejecución se eliminó al terminar conforme a esa configuración.

Se llamó publicar_nota_opmx una sola vez con el request original. Primero respondió PUBLISH_SUBMITTED; se consultó el recibo sin reenviar. Lectura109462: **COMPLETED/RECONCILING, EXISTING_RESULT_CONFIRMED**, una solicitud, dos targets, un submission y aviso Telegram SENT. No se fabricó ni reactivó un evento y no cambió la revisión.

## Resultado durable y lecturas independientes

| Medio | Post | Estado | Categoría | Hero / destacada | Interiores |
|---|---:|---|---:|---|---|
| OPURO |11442|publish|52|11436 /11437|11438,11439,11440,11441|
| OPOL |4308|publish|6|4302 /4303|4304,4305,4306,4307|

CMS autenticados109468/109469: categorías exactas, cuatro core/image propios por medio en párrafos2/4/7/10 y ALT verificados. Al retirar únicamente esos bloques nativos exactos, el Gutenberg coincide íntegramente con el MASTER enviado en ambos destinos. No se trasplantaron IDs ni URLs de otro sitio.

Lecturas públicas109474/109475:200, título/contenido presente y canonical exacta:

- https://oxigenopuro.com.mx/cuera-tamaulipeca-record-guinness-tula/
- https://oxigenopolitico.com.mx/cultura/cuera-tamaulipeca-record-guinness-tula/

Cierre operativo109476/109478: seis escritores exactos inactivos, una suscripción READY vigente,409SENT y missingDeliveries=0. Preview configurado activo, una suscripción, cero solicitudes actuales inciertas. Son valores del corte, no garantías futuras. Utilidades41k y5CVS restauradas a sus dos nodos, parámetros, credenciales y opciones originales e inactivas; ZZdh intacta. El permiso adicional de El Liberal de issue54/GuardPR39 **sigue sin instalarse**.

[Datos completos de aceptación](acceptance.json). [Prefijo aplicado al Motor](motor-prefix.txt).
