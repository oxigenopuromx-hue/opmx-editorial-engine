# Ometepec — activación original del Carrusel recuperada

30 de noviembre de 2026 · seguimiento91, complementa89.

## Hallazgo confirmado

El operador sí activó /carrusel OPURO y el bot sí guardó la instrucción. El registro continúa enabled=true, revisión14, mensaje7426, actualizado el30/11/2026 a las16:44:58, Ciudad de México. No hubo que inventar ni repetir un comando.

| Momento local | Evidencia | Efecto anterior |
| --- | --- | --- |
| 16:44:58 | Elección enabled=true, revisión14, mensaje7426 | Carrusel activado |
| 17:13:05 | Cierre de recuperación20, snapshot16 | La cola descartaba la revisión recuperada |
| 17:56:29 | Cierre de recuperación23, snapshot20 | La exclusión persistía al publicar la nota final |
| 19:27 | Guard PR48 desplegado, manifest113372 | requested=true; trabajo de revisión23 creado desde la elección original |

La lectura anterior113341 devolvía requested=false y no había job, pero ese NO era un cálculo de elegibilidad, no la elección guardada. packageSummary imponía ausencia de lease y recovery_closure; refresh también exigía rc.package_id IS NULL. Por eso las reaperturas para corregir los bloqueos de Publisher dejaron sin efecto la activación, aunque su fila siguiera intacta. La recomendación anterior de repetir el comando no era necesaria.

## Corrección y aceptación

Guard PR48: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/48

Producción release/production:6bf7363f62898a3ce97d268d3aba08f8f305592f, Hostinger, sin Actions. 13/13 pruebas focalizadas del store con adaptador SQL transaccional en memoria. No se afirma integración MariaDB: el SELECT diagnóstico113347 no tuvo acceso remoto y su consulta original fue restaurada; no se alteró la conexión ni la base.

El resumen distingue la elección original del estado de edición/generación. El backlog conserva el opt-in hasta la primera publicación real del mismo paquete, con archivo COMPLETE, recibo PUBLISH auténtico, versión actual, mismo propietario/destinatario y elección revalidada bajo bloqueo. Impide regenerar por UPDATE/segunda publicación, editor activo, cancelación o cualquier trabajo anterior. Sigue usando las fotos originales y el renderer fijado; no modifica la nota web ni el default NO.

Manifest autenticado113372 acredita la elección14 y ambos cierres. El nuevo job es car_d20781f897df533371e783ddde2aa9e8a7dd67dad1612616, revisión23, request original tg_3f9af59d5fa4932b2fe8364b75e6b8dc907adf97a5e75f32b31265a11876d6f8. Conserva requestReceiptHash c5081f04cd0a5193a4d1bbca49a72f34542876ebe4f0d171b0c79f35cf492295. Sus cuatro fotos provienen del archivo acreditado. La entrega del evento al Motor quedó SENT y la ejecución250e81be-6254-8333-af6b-ef8e99694a40 comenzó a las19:27:41. El acuse del evento no equivale a un ZIP entregado; consultar el estado final del job antes de afirmarlo.

La nota OPURO11450 y su cierre administrativo se conservan. Este defecto corresponde a Publisher, no al diseño del motor Carrusel. Evidencia técnica sin cuerpos privados ni capacidades: evidence.json.

## Corrección del seguimiento anterior

Este informe sustituye la interpretación del primer seguimiento: el NO derivado no probaba falta de solicitud. Ya no es necesario pedir al operador que vuelva a activar este paquete. La conclusión precisa es: instrucción recibida y conservada; excluida por la política de recuperación anterior; recuperada por la corrección. La generación/entrega se registra aparte y permanece pendiente mientras no haya acuse específico del ZIP.

Ambos diagnósticos temporales (HTTP y MySQL) quedaron restaurados exactamente a sus nodos, parámetros y conexiones originales y siguen inactivos. El corte del informe acredita trabajo creado y evento entregado al Motor; no acredita todavía CAROUSEL_DELIVERED.
