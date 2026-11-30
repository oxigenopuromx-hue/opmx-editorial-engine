# Argumentos de archivos Telegram y formulario manual — v1
Fecha: 30/11/2026. Seguimiento: issue87.

## Incidente
El paquete de Ometepec tg_3fbfce11303a80dab44ceb4c5c2f1f810470d899 fue bloqueado en revisiones16 y20 con REQUEST_CONFLICT. La última ejecución registrada del Motor informó INVALID_ARGUMENT en validar_archivos_opmx, por incompatibilidad con controles manuales; no llamó a Publisher y cerró ATTEMPT_BLOCKED.

El clasificador MCP instalado reconoce request_id tg_ de64hex como Telegram y rechaza la mera presencia de destinos, modo_contenido o texto_literal. El texto de error agrupa destinos inválidos y controles incompatibles; por sí solo no identifica cuál de los tres parámetros se envió ni prueba un duplicado. La reproducción offline confirmó la incompatibilidad y la ruta correcta.

## Dos contratos
| Ruta | Selección y literalidad |
|---|---|
| Telegram, request_id tg_64hex | destino singular canónico del selector verificado. Omitir destinos, modo_contenido y texto_literal. Guard verifica los controles del receptor, la decisión y la prueba del texto original. |
| Formulario manual, identidad no Telegram | Conserva destinos, modo_contenido y texto_literal conforme a su contrato existente. No hereda autorización Telegram. |

Esto no elimina LITERAL, no transforma una nota en EDITORIAL y no retira la comparación del original. El MASTER conserva CONTROL_EDITORIAL.MODO_CONTENIDO=LITERAL y la correlación PACKAGE_ID/REVISION/REQUEST_ID; la prueba real de Guard y el reconocimiento de decisión siguen siendo obligatorios. La clasificación de los cuatro sitios tampoco autoriza publicarlos todos.

## Construcción
Cargar tools/telegram/publisher-file-arguments.mjs del commit fijado en el Motor, incluidos sus imports. Sólo después de chooseMotorPolicy e integridad de fuentes:

```js
const args = buildTelegramFileArguments({
  operation: 'validar_archivos_opmx',
  packageId, revision, requestId, policy,
  masterFile: absoluteMasterPath,
  hero: absoluteHeroPath,
  featured: absoluteFeaturedPath
});
// Pasar exactamente args a validar_archivos_opmx, sin controles manuales.
```

También admite preparar_borrador_opmx sólo con policy.mode=DRAFT y publicar_nota_opmx sólo con PUBLISH; agrega confirmar_publicacion=PUBLICAR exclusivamente a esta última. Rechaza deriva de request_id/revisión/destinos, controles extra, autorización ausente y rutas que no sean absolutas. OPOL solo puede omitir Hero conforme al contrato previo. Conserva la semántica histórica de TODOS según la versión de política.

El helper construye argumentos: no demuestra autenticidad, disponibilidad de archivos o aprobación editorial; no realiza IO, no concede capacidades y no sustituye las barreras del servidor. No es la ruta de publicar_borradores_opmx, que conserva sus IDs/recibos originales.

## Diagnóstico y recuperación
Un error de argumentos antes del escritor no acredita duplicidad. REQUEST_CONFLICT sólo corresponde a evidencia concreta de conflicto de identidad o registro. Cuando no exista un código más específico acreditado, usar VALIDATION_FAILURE_UNSPECIFIED (36) y conservar la causa exacta de parámetros en Work, sin diagnosticar una estructura MASTER o un fallo CMS no observados.

Una respuesta INVALID_ARGUMENT conocida no autoriza escribir ni repetir automáticamente un intento bloqueado. Antes de recuperar hay que verificar alcance original, ausencia de efectos, fuentes y runtime con el protocolo administrativo existente, o retomar el paquete mediante /abrir, /listo y la nueva confirmación que muestre el bot. No pedir que se reenvíen materiales, cambiar slug o crear otra clave para eludir el bloqueo.

Esta corrección de instrucciones no reanuda por sí misma el paquete de Ometepec. Su aceptación real posterior se registra aparte.

## Pruebas
`node --test tools/telegram/publisher-file-arguments.test.mjs` cubre selección de los15alcances, políticas históricas, preservación de identidad, separación de controles manuales, modo del escritor y referencias nativas.

Para contrastar el módulo con el clasificador instalado, obtener el jsCode exacto del nodo Protocolo MCP archivos de la versión activa, sin credenciales ni IO, y ejecutar:
```sh
OPMX_CLASSIFIER_SOURCE=/ruta/local/classifier-installed.cjs node --test tools/telegram/publisher-file-arguments.test.mjs
```

La prueba opcional usa VM sin red, valida las tres operaciones de archivos con los argumentos corregidos y reproduce los nueve rechazos por contaminación manual. No ejecuta el escritor ni llama a CMS. Sin ese archivo, la prueba de integración se informa omitida, nunca como aprobada. Sin GitHub Actions.

