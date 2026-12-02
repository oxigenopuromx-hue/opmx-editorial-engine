# Issue93 — aceptación de instalación de cola durable

2 diciembre2026, Ciudad de México.

## Corte 2 diciembre 2026 — cola durable del Motor instalada

Guard PR55 integrado y desplegado en Hostinger: c72be331a01dba7dca3c3151404d55663b377c72 (fuente 4f7886edcc0a5ce69e9314121f331c4d6271b7e2). MCP activo db2ebc1d-4dae-4b3c-8064-04a1081f4c1d: sólo cambió Formatear fuente privada MCP; los otros232 nodos, conexiones, grupos y settings se conservaron. El Motor único6ae9095256948191b33f1e023fbfbf8b mantiene el prompt anterior íntegro tras un prefijo de cola, los tres triggers READY/PREVIEW/CAROUSEL y ninguna programación periódica.

Para nuevos READY, Guard conserva una cola autenticada y permite hasta tres avisos auditados al mismo consumidor si el callback fue SENT/2xx, el intento sigue QUEUED sin token y no hay efectos. Retrasos120/300/600s desde el SENT anterior; límite8 de transporte. Mantiene evento, revisión y request_id; cada nota conserva claim atómico y todas las validaciones originales. El Motor puede recoger hasta cinco pendientes distintos por ejecución. No se recuperan históricos automáticamente. Corte durable: 2026-12-02T15:58:07.450Z (09:58:07 CDMX).

Pasaron59 comprobaciones de integración MariaDB11.8.9 aislada y39 del formateador MCP real (98). Lectura auténtica posterior: MOTOR_QUEUE_OBSERVED, cola vacía, write_authorized=false/retry_permitted=false; recibo original HORIZONTE180/SENT preservado. Hostinger mostró despliegue completado/actual y dependencias sin vulnerabilidades. No se publicó una prueba. Primera recuperación automática real pendiente de observar; el origen interno del desfase de planificación no está acreditado. Issue93 permanece abierto.

Evidencia, límites, instalación y reversión: docs/operations/motor-durable-queue-20261202/acceptance.md y release-evidence.json. Diseño/código: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/55.


## Estado comprobado

El HTTP200 del callback sólo acredita transporte. Esta corrección permite al mismo Motor consultar la cola de trabajo pendiente y al trabajador existente volver a despertarlo con límites; no añade otro Motor ni un horario. Conserva las autorizaciones y todas las barreras de cada paquete. El rearmado sólo se aplica a nuevos eventos posteriores al corte, tras probar ausencia de claim y efectos; los intentos en ejecución, bloqueados o inciertos no se reinician.

Se comprobó el formateador MCP antes/después con respuestas reales del código y fixtures, el aislamiento de propietario, nueve ledgers, sesiones/leases/materiales pendientes, integridad del evento, ocho supervisores concurrentes, suscripción parada/vencida, sólo2xx, retrasos/tope y reintento503 estable. Las pruebas no tocaron producción ni crearon notas CMS.

Readback de producción de tg_5685441a3acc53422f571ef1eaec05c9fe8194a4 rev8: cola auténtica vacía y recibo a22900864b8780706954e766e2774f3b1789d91d7fb004e8f52b07333369880d, HORIZONTE180, PUBLISH/TelegramSENT, sin escrituras repetidas. El estado READY del contenedor no se interpreta como intento QUEUED; el recibo y el cierre anterior siguen válidos.

## Referencias y reversión

Código y pruebas: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/tree/4f7886edcc0a5ce69e9314121f331c4d6271b7e2
Diseño y procedimiento: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/blob/4f7886edcc0a5ce69e9314121f331c4d6271b7e2/docs/operations/motor-durable-queue-20261202/design.md
Issue: https://github.com/oxigenopuromx-hue/opmx-editorial-engine/issues/93

Reversión sin tocar datos: restaurar event-store/fence-preview-start del parent9293b9c6edbb8e962f73f0c0cb5daa57b535e4c0, retirar sólo el prefijo nuevo y, si procede, el formateador original versionado como fixture. No borrar el corte ni auditorías, ni resetear intentos, modificar eventos o repetir notas. Un callback pendiente no habilita otro Publisher.

## Pendiente de aceptación operativa real

No había nuevos eventos elegibles al leer la cola. Sigue pendiente observar un callback real aceptado sin claim y su recuperación automática, o un lote real atendido desde la cola. No se simula una publicación para marcarlo terminado. Si los tres avisos no logran ejecución, el intento permanece protegido y se conserva su identidad para diagnóstico/conciliación. No atribuir la causa interna a pérdida, deduplicación, cuota o Carrusel sin trazas. Issue93 continúa abierto para este seguimiento; instalación verificada no significa planificador interno corregido.


## Cierre de empaquetado y verificación adicional

PR56 integrado: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/56. Release final106289a0c4db1ab12067a6652090026a5c1e69d4, fuente9cd8b86cedb565b2ac2a04cfa8a4de1481d93e6f, desplegado/actual en Hostinger01a2377f-79cd-71a5-9aa4-da811d831d99, 2 diciembre2026 a10:04 CDMX. El cuerpo Code de n8n se guarda como tools/telegram/motor-queue-mcp.code.txt para que el comprobador de módulos ESM no intente interpretar un return propio del sandbox. El contenido instalado en n8n y la lógica del Guard no cambiaron. npm test pasó las tres suites existentes; el chequeo de sintaxis cubrió los35 módulos materializados, incluidos todos los modificados y las dependencias de estas suites. La prueba del formateador siguió39/39. Después del reinicio la lectura auténtica conservó not_before=2026-12-02T15:58:07.450Z y el recibo HORIZONTE180; cola vacía. Ninguna publicación de prueba ni reanudación histórica.
