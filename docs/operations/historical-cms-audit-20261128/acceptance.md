# Auditoría de pendientes históricos contra CMS — 28/11/2026

Estado: **revisión de sólo lectura completada**. No se modificó ninguna nota, intento, fence, material, revisión, solicitud, recibo ni evento. No se cambió el Motor ni su suscripción. No se utilizó GitHub Actions.

## Criterio indicado por Dirección

Contar la nota como publicada si aparece en `publish` en al menos uno de los destinos solicitados. Las ausencias o borradores en otros medios no la convierten en una nueva publicación pendiente. Este criterio clasifica la cobertura editorial; no fabrica un recibo de Publisher para una solicitud distinta ni asigna posts de otra solicitud al intento original.

## Resultado del cotejo

Los doce intentos BLOCKED corresponden a **ocho notas distintas y un paquete vacío**. Hay tres pares de intentos sobre la misma nota: Beatriz Mojica, Trump/Nvidia y Presupuesto2027.

**Ocho de los doce intentos corresponden a cinco notas ya publicadas.**

| Nota | Paquetes bloqueados | OPURO | OPOL | LIBERAL | HORIZONTE | Conteo editorial |
|---|---|---|---|---|---|---|
| Registro de Beatriz Mojica | tg_cebfaf9429fa394527a5b94c430c465157bb3fe1 r19; tg_0409f79e7925ad388d432c4dd44ea3b83f472c81 r8 | 11100 publish | 4048 publish | Sin coincidencia | Sin coincidencia | Publicada |
| Trump: compras y ventas de Nvidia | tg_2ab1a4cdfb7b7652342ae8ce29ee062525214458 r8; tg_46e19d117693aa3cb8061302920c38cee6a4300c r11 | 10903 publish | 3906 publish | Sin coincidencia | Sin coincidencia | Publicada |
| Lanzamiento GTA VI | tg_a340da1f201472cb0b3ee69adcb07be7137a4d16 r9 | 10816 publish | Sin coincidencia | Sin coincidencia | Sin coincidencia | Publicada |
| Sheinbaum y Albanese: inversión energética | tg_b5b8f781f4c768c7651ad28d2a36da536af56603 r8 | 10811 publish | 3815 publish | 501 publish | Sin coincidencia | Publicada |
| Aprobación Presupuesto2027 | tg_086014c198ded6762a2a826fb4018227a7388217 r19; tg_610b4b8a5e787fa11d91961706a9450debb9dc44 r8 | 10438 publish | 3477 publish | 307 publish | 75 draft | Publicada; el borrador adicional no impide contarla |

Se cotejaron textos originales, asunto y datos distintivos, además de los títulos: registro de Mojica del 23nov y plazo del 26nov; operaciones de Nvidia de hasta265mil/15mil dólares en septiembre; GTA con Rockstar, Jason/Lucia, lanzamiento19nov y13años; encuentro Sheinbaum–Albanese en Shenzhen sobre hidrocarburos; Presupuesto10.6billones, recorte INE y obras de agua en Jalisco. Para Sheinbaum el paquete contiene una liga de Infobae sobre esa reunión: se confirma una cobertura del mismo acontecimiento, no identidad literal de bytes con esa página externa. No se tomó una coincidencia genérica de persona o tema como equivalencia de una nota diferente.

## Publicaciones no localizadas

| Nota | Paquete | Destino original acreditado | Resultado en los cuatro CMS |
|---|---|---|---|
| OPMx Data Lab: bots en publicaciones sobre Frank Aguirre | tg_609b7b9e8e140bed23af12dab19f404f7dca981c r8 | OPOL | Sin coincidencia de la nota |
| Sede de policía, bomberos y Protección Civil en Zimapán | tg_b2a868f25c2c395591d744e1b0bda5fbbf334c4c r8 | OPURO | Sin coincidencia de la nota |
| Trump: sanciones a centros de datos en el extranjero | tg_d8c87521d390c55ace62679ab57b9622e5a9ab69 r9 | AMBOS con política histórica publish-todos-v3 | Sin coincidencia de la nota |

Las búsquedas de Frank Aguirre incluyeron otros artículos reales de esa persona; ninguno fue confundido con la auditoría de bots. Las búsquedas de Zimapán incluyeron la muerte de un minero y otras noticias, que tampoco son la sede de seguridad. Se ampliaron consultas a “Hermilo Trejo”, “Trump centros”, “datos extranjero” y la frase exacta “OPMx Data Lab”. Sin coincidencia localizada no significa prueba absoluta de inexistencia histórica ni permiso para volver a enviar.

`tg_612c58288290bb97bf29cd37d846ce03133d4b82` r4 sólo contiene dos textos acreditados: `/nuevo` y `/listo`, sin contenido editorial ni archivos. No representa una novena nota lista para publicar. Se conserva BLOCKED/SCOPE_UNCONFIRMED; no se canceló automáticamente.

## Samuel Hernández

El caso adicional `tg_ce1a4092162362c85c241d545b3bdd32c3e04beb` r21 también se cuenta como **publicado**: OPOL4182, `publish`, título “Samuel Hernández: trayectoria, capacidad y experiencia rumbo al 2027 en Tecámac.”, slug `samuel-hernandez-trayectoria-tecamac-2027`. Su solicitud continúa `SUBMISSION_UNCERTAIN`, intento RUNNING y fence WRITING, con aviso final no registrado. Esto es una conciliación administrativa de cierre pendiente, no otra nota por publicar. No se modificó el intento ni se reenviaron sus materiales.

## Evidencia y límites

- Se recuperaron los doce manifests privados y67 textos; bytes y SHA256 completos comprobados antes de leerlos. Originales y huellas conservados.
- Consultas autenticadas GET en los cuatro CMS con `context=edit`, `status=any`, búsquedas en título/contenido y metadatos de paginación. Ejecuciones n8n105645,105655 y105658. La consulta auxiliar amplia “Data Lab” tiene dos páginas en OPURO y no se usó como negativo exhaustivo; las consultas por Frank Aguirre y frase exacta fueron completas.
- Lectura independiente de los trece IDs existentes en n8n105659: doce posts `publish` y un `draft`, correspondientes a seis notas distintas al incluir Samuel. Se guardan hashes del contenido CMS, fecha de observación, IDs, slugs y estados en acceptance.json.
- Se reutilizó la utilidad inactiva41kQE94ZJVfarH2n con credenciales existentes y nodos exclusivamente GET. Quedó restituida a sus dos nodos, parámetros y conexiones originales, inactiva y sin advertencias pendientes. No se alteraron los flujos productivos de escritores.
- La conexión directa del plugin WordPress a OPURO devolvió HTML; se continuó por las lecturas autenticadas de n8n ya configuradas. No se cambiaron firewall, credenciales ni permisos.
- Se releyó Engine issue28. Se conserva su separación entre la cobertura ya publicada y las órdenes posteriores de cada paquete. Este cotejo no ejecuta la cancelación histórica de Milenio ni de ElDemócrata y no vincula automáticamente los IDs de otra solicitud.

En el conteo editorial de este corte quedan **tres notas sin publicación localizada**. Las cinco localizadas y Samuel no deben proponerse como nuevas publicaciones por el solo estado de sus intentos. El cierre durable de los registros es una operación distinta y no se fingió en esta auditoría.

Datos estructurados: [acceptance.json](acceptance.json). Seguimiento histórico: [Engine issue28](https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/28).
