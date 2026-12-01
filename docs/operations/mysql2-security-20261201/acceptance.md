# Publisher — corrección de vulnerabilidades mysql2

Estado: **CORREGIDO Y VERIFICADO EN PRODUCCIÓN**. 1 de diciembre de2026, hora de Ciudad de México.

## Hallazgo

La alerta de Hostinger y el panel autenticado coincidían:12 paquetes analizados, tres vulnerabilidades en mysql2@3.24.6 (una alta y dos moderadas), escaneo13:24. Se verificaron los tres avisos oficiales del mantenedor, además del registro npm de3.26.0.

| Aviso | Gravedad | Corrección mínima | Problema |
|---|---|---|---|
| GHSA-f763-mv98-7rv9 | Alta7.4 |3.25.0| Escapado de valores de query con NO_BACKSLASH_ESCAPES |
| GHSA-mccj-fxgw-vqw2 | Moderada5.9 |3.26.0| La cadena false en configuración podía activar cleartext |
| GHSA-cc6q-ch5m-cffx | Moderada5.9 |3.26.0| Recuperación no validada de clave RSA en autenticación sin TLS |

Fuentes primarias:
- https://github.com/sidorares/node-mysql2/security/advisories/GHSA-f763-mv98-7rv9
- https://github.com/sidorares/node-mysql2/security/advisories/GHSA-mccj-fxgw-vqw2
- https://github.com/sidorares/node-mysql2/security/advisories/GHSA-cc6q-ch5m-cffx

## Cambio acotado

Guard PR53: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/53 . Base productiva f5841649034bbd68e8c876ec6fc8b869491561e8, preservando PR52/Carrusel y los arreglos anteriores de portada/cola. Commit de cambio d18ace9c0143bed5b19fd531b07b866a47527cca; merge productivo **a34b2ce5907cd0d7a0654436d9a9eacd0f93a1b3** en release/production.

Sólo tres archivos: package.json fija mysql2 exactamente3.26.0; package-lock.json actualiza versión, integridad y árbol transitivo; tests/mysql-security-regression.mjs incorpora la regresión aislada. Todos los archivos tools/ y scripts/ del entorno probado se cotejaron por SHA Git contra la revisión productiva exacta, sin diferencias. No se desplegó un checkout antiguo ni se sobrescribió el avance de Carrusel.

La configuración real del pool conecta a127.0.0.1:3306 y se conservó. No se cambió contraseña, credencial, permisos, SQL mode de producción ni configuración del bot/n8n/Motor. No se añadió allowPublicKeyRetrieval=true ni otra excepción que desactive el parche. La corrección se realizó en GitHub para conservarla en futuros despliegues; no se usó la autocorrección del panel como cambio local sin versionar.

## Pruebas

- npm test aprobado: sintaxis de151 archivos, cancelación/reapertura, receptor y alcance literal.
-56 grupos SQL reales MariaDB11.8.9, ocho confirmaciones concurrentes, identidad original/rollback/lectores de alcance; sin escrituras CMS.
-22 pruebas de contratos, frontera HTTP, opt-in/reaperturas Carrusel y transporte de eventos, todas aprobadas.
-8 grupos de seguridad aislados con mysql2@3.26.0: query y execute conservan comillas/backslashes como datos en los modos normal y NO_BACKSLASH_ESCAPES; false booleano/cadena mantienen las opciones desactivadas; flags inválidos se rechazan; ambos plugins rechazan el intento de solicitar una clave RSA no autorizada. Usan una contraseña sintética y una base efímera; no atacan ni modifican producción.
-npm audit --omit=dev devolvió0 vulnerabilidades después del cambio. También devolvía0 antes pese a los tres avisos del panel; por ello no se utilizó ese feed como evidencia única de corrección. La versión se contrastó con los tres avisos y con el nuevo escaneo Hostinger.
-Las pruebas ZIP adicionales se intentaron sin su fixture renderizado y no llegaron al ensayo de producto. Se recuperaron los prerrequisitos del contrato y sus22 pruebas sí pasaron; el renderizado ZIP no se presenta como aprobado en esta entrega, que no cambia renderer ni sus activos.

Reproducción de seguridad: `OPMX_ISOLATED_TEST=1 OPMX_MARIADB_RUNTIME=/ruta/al/runtime node tests/mysql-security-regression.mjs`. Ejecutar contra un runtime MariaDB local de pruebas, nunca con datos o credenciales productivos. El script crea/elimina sólo su base efímera y termina su proceso local.

## Aceptación de producción

Hostinger mostró **Se ha completado**, commit a34b2ce5, despliegue01a2331b-c93c-7269-bee2-66eae683fe38, duración48segundos,13:37. Node24.x. Se usó exclusivamente la integración automática de release/production; sin GitHub Actions.

En Seguridad→Vulnerabilidades, panel https://hpanel.hostinger.com/websites/publisher.oxigenopuro.com.mx/hosting-security/vulnerabilities : **No se encontraron vulnerabilidades**, escaneado2026-12-01 13:37. Los tres avisos anteriores desaparecieron del escaneo Node.js.

Diagnóstico autenticado n8n116363 devolvió HTTP200/CAROUSEL_HEALTH con lectura real de jobs y entregas de DB. Tras comprobar visualmente el despliegue completo se repitió sólo lectura en116364 para confirmar acceso real con el parche. El diagnóstico original v8wp9zbZv9KxTL9y permaneció inactivo y sin modificaciones; no se crearon notas, medios, trabajos o mensajes para esta prueba. La revisión package-lock.json de release/production acreditó mysql2@3.26.0 e integridad sha512-zM3GPCWL1gHvOr+9IWoYxKLTWGQlY1n+m1lTRClgXp6IN+xcSpoZC+XMJbH3i+0ZRZPxCIxbPjn2uuVpGO90Hg==.

## Continuidad

No quedan estas tres vulnerabilidades pendientes en el escaneo. El panel analiza de nuevo tras cada despliegue. Si en el futuro cambia el método de autenticación del servidor, conservar la protección: resolver TLS o clave del servidor fijada, sin habilitar recuperación pública para evitar un error. Esta corrección no reanuda ni reenvía paquetes editoriales, ni modifica la investigación pendiente del planificador en issue93.
