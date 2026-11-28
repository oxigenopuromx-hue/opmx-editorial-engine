# Clasificación inicial de cuatro medios — aceptación 28/11/2026

Estado: **ACTIVE_VERIFIED**. Guard PR34 integrado y desplegado por la integración Hostinger existente de `release/production`, commit `49883fffd156ca5e4f23149530e48cbf1b094fa1`. Hostinger mostró **Se ha completado · Actual**, inicio16:43:24, hora de Ciudad de México. No se utilizó GitHub Actions.

## Comportamiento final

La primera generación de una nueva CREATE del Motor Telegram define las categorías de OPURO, OPOL, LIBERAL y HORIZONTE mediante catálogos actuales. Horizonte conserva categoría/tema, región, municipio real de BCS o null explícito y tipo de contenido. El MASTER y su archivo editorial guardan nombres e IDs, incluso para destinos que no se publican inicialmente.

El Motor usa `applyInitialClassifications` y `validateInitialClassifications` de `tools/editorial/initial-classification.mjs`, fijado a `eeb2b65121e1a0ddc9f9b44f00e46f99c2380184`. MCP repite la comprobación autenticada de los cuatro catálogos antes de entregar a escritores. Guard exige el plan completo al crear una captura nueva; un manifest existente conserva su hash y su semántica anterior.

Una publicación adicional recupera esa clasificación y la revalida en el CMS de destino. No vuelve a pedir datos completos cuando siguen vigentes. Si cambian IDs/catálogo, existe una ambigüedad real o el operador decide otra selección, exige una propuesta revisada. Las notas históricas sin esos datos conservan la selección explícita previa; no se reescribieron sus archivos ni se retroprocesaron paquetes.

El texto LITERAL, las imágenes y los permisos de publicación permanecen independientes de la clasificación. **AMBOS sigue siendo OPURO+OPOL.** Tener cuatro clasificaciones no crea borradores ni publica en otros medios. Las rutas manuales sin scope Telegram mantienen su contrato existente; el cambio se aplica a la primera generación del Motor Telegram.

## Versiones

- MCP `bnzVMNkZuGO1GQCZ`: versión activa `9f020070-25b3-45fd-9c13-784ea9d3466f`,214nodos. SHA256 del grafo ejecutable: `bb34f5822b578455162628d4561d1a0f8ceb0873f854405e435dbfaae6a7d06a`. Los203nodos previos y sus parámetros permanecen iguales; once nodos nuevos hacen GET/verificación. El builder reproducible y la lectura independiente del draft coincidieron por hash antes de publicarlo.
- Shared `4o7K5TmKc7joScqB`: `76d0a895-a53f-4c7d-b2e0-8e1a31438e81`, sin cambio. Ya conservaba el MASTER completo, incluido CATEGORIAS, en el archivo.
- Formulario manual `Mt7ts2EGPbyaTC2o`: `04ea731f-181c-47e0-9794-2e922aca40b9`, sin cambio.
- Demás escritores: C4hk6fQQomueYC8f `1eca0334-b3af-45d9-ac80-341e99a09faa`; qBmLf0DmcMSfuWvm `355d529f-8bd6-4f58-8ba4-4cd19d8ac658`; lgh8mpDLuJHTVCKk `130b5033-3389-40dc-bd5c-0d8e47529a8c`. No se ampliaron caller policies ni permisos.
- Receptor Telegram conserva versión `b863e30a-0135-47d9-95f0-a58a839f73e1` y68nodos.
- Motor único `6ae9095256948191b33f1e023fbfbf8b`, habilitado. Prompt63,340caracteres, con los61,455anteriores intactos como sufijo. Mismos eventos ready/preview y cola telegram-editorial; no se creó otro Motor ni suscripción adicional.

El canvas MCP anterior ya era denso; se conservaron sus grupos y se añadieron cuatro grupos válidos para las lecturas. La advertencia cosmética de cantidad de cajas no representa nodos desconectados, grupos rechazados ni un fallo del grafo ejecutable.

## Validación

- **24 pruebas unitarias**: cuatro clasificaciones obligatorias, nombres duplicados e ID OPURO, jerarquía OPOL, autoridad categoría/tema Horizonte, región, municipio y tipo; preservación de LITERAL, originales e imágenes; catálogos incompletos y paginación de101términos; scope AMBOS intacto; manual bypass; compilación de código nativo y conexiones; archivo y copia posterior a Horizonte sin selección manual; IDs obsoletos rechazados y fallback histórico.
- **24 grupos MariaDB aislada**, derivados de la prueba de archivo real: persistencia íntegra de las cuatro clasificaciones, rechazo de cada sitio ausente sin insertar filas, manifests históricos inmutables/idempotentes, doce llamadas concurrentes a blobs, deduplicación, quota, corrupción y rollback. Cero escrituras CMS.
- **22 regresiones unitarias** de conciliación administrativa anteriores, sin fallas.
- **n8n106397**: QA del código candidato en el entorno nativo, con cuatro catálogos reales autenticados. MASTER y contexto exclusivamente de prueba en la utilidad inactiva; sin solicitud Telegram real ni IDs/capacidades de escritor. Resultado `INITIAL_CLASSIFICATION_NATIVE_QA_PASS`, cuatro sitios verificados, selección de prueba OPURO+OPOL intacta, cero escrituras CMS, mensajes o eventos. No se ejecutó el flujo productivo con un evento Telegram simulado.

## Aceptación productiva posterior al despliegue

- **n8n106417**: `/v1/telegram/runtime/observe` devolvió HTTP200 `RUNTIME_OBSERVED`, seis versiones coincidentes y escritores running/waiting/new vacíos, a22:44:09UTC. Se observó con el scope auténtico del paquete bfe7r8 sólo para lectura; no se reemitió su evento ni se interpretó la observación como permiso o prueba de terminación del Motor.
- **n8n106419**: `EVENTS_STATUS`, una suscripción ACTIVE vigente,396entregas SENT y `backlog.missingDeliveries=0`. Son contadores de este corte.
- Relectura de Automations: Motor habilitado, prompt exactamente igual al preparado y sufijo anterior íntegro. Habilitarlo no se usó como única prueba de continuidad: se comprobaron también suscripción y entregas.
- Lectura Archivos/MCP de Blanca `tg_bda4884bea6eb34bb05bd8368f90d597be1570a8`: PACKAGE_FOUND, revisión11, seis materiales y WRITER_RESULT_CONFIRMED. No se cambió su clasificación, inventario, revisión o resultado histórico.
- La utilidad41kQE94ZJVfarH2n quedó restaurada a sus dos nodos, parámetros y conexiones originales, inactiva; 5CVS0VFjjSGv075b siguió inactiva. No hubo avisos Telegram de prueba ni cambios a notas o paquetes.

La prueba de persistencia/copia se realizó en MariaDB aislada y la validación de los catálogos en n8n con lecturas reales. **No se creó ni publicó una nota de prueba en producción**, ni se fabricaron recepciones, confirmaciones, eventos o capacidades. La primera nota nueva real posterior al despliegue seguirá el protocolo normal del operador.

Guía: [INITIAL_FOUR_SITE_CLASSIFICATION_V1.md](../../INITIAL_FOUR_SITE_CLASSIFICATION_V1.md). Datos: [acceptance.json](acceptance.json). Código: [Guard PR34](https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/34). Motor/helper: [Engine PR74](https://github.com/oxigenopuromx-hue/opmx-editorial-engine/pull/74), issue73.
