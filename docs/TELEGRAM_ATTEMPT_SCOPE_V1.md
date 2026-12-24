# Confirmación de alcance después de `ATTEMPT_STARTED`

El Motor de Telegram registra el campo exacto cuando falla la confirmación del alcance después de reclamar un intento. Ante un rechazo anterior a los escritores, llama una sola vez a `bloquear_intento_telegram_opmx` y verifica el cierre antes de terminar ese intento.

## De dónde proviene cada dato

| Dato | Evidencia |
| --- | --- |
| Paquete y revisión | Evento `READY`, lectura `PACKAGE_FOUND` y argumentos de la llamada única de inicio. |
| Evento y capacidad | Respuesta directa `ATTEMPT_STARTED`. La capacidad queda en memoria privada. |
| Modo, destinos y política | Selector autenticado, controles verificados y, cuando corresponde, decisión confirmada. |
| `request_id` y acuses posteriores | Identidad canónica de la revisión y respuestas directas de las validaciones de su rama. |

El acuse de reclamo devuelve `status`, `event_id`, `attempt_token` y `retryPermitted`. El Motor toma paquete y revisión de la llamada original, junto con el evento y el inventario autenticados. Los campos `package_id`, `revision` y `destination` pertenecen a las comprobaciones de alcance posteriores.

## Registro y cierre

El resultado de la ejecución conserva paquete, revisión, etapa, código, campo y el estado de cierre que devolvió Guard. Por ejemplo, `ATTEMPT_SCOPE_FIELD_MISMATCH` en `policy.destination` o `ATTEMPT_SCOPE_FIELD_MISSING` en `decision.revision`. Cuando Guard devuelve sólo `SUBMISSION_SCOPE_UNCONFIRMED`, el campo observado es `publisher_scope.status`. Esa respuesta deja indeterminada la validación interna que originó el rechazo.

`ATTEMPT_BLOCKED` y `BLOCKED_REPLAY` acreditan que Guard dejó el intento en `BLOCKED`. Una capacidad inexistente, inválida o vinculada a otro evento, o un acuse de cierre ausente o negativo, deja el caso pendiente de conciliación. Una llamada al escritor iniciada o incierta también exige conciliación. El cierre no se repite y el registro omite la capacidad y los valores privados.

La instrumentación se aplica al Motor existente y a su disparador `READY`. Las ramas de vista previa, carrusel y conciliación posterior al escritor conservan sus contratos. La revisión 7 de la nota de Sam Altman, recuperada mediante el cierre administrativo de Guard, proporcionó el caso de regresión.

## Verificación

`node --test tools/telegram/motor-attempt-scope.test.mjs` cubre el acuse real de inicio, campos ausentes o discordantes, falta de capacidad, cierre confirmado y cierre incierto, y una posible escritura anterior. El prefijo instalado en el Motor queda versionado en [motor-attempt-scope-prefix.txt](telegram-attempt-scope-motor-prefix.txt).
