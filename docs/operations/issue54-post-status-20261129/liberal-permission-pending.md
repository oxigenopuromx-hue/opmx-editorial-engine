# Issue54 — permiso mínimo de El Liberal pendiente

29/11/2026. El flujo Telegram de borrador/papelera está desplegado; se conserva el bloqueo seguro de papelera de notas ajenas en El Liberal hasta autorizar un ajuste específico. [Aceptación del flujo](acceptance.md).

Lectura productiva108862: usuario2, rol author, edit_others_posts=true, delete_published_posts=true y delete_others_posts=false. El post620 es del autor3 y está draft. No se cambiaron usuarios, roles, autores o notas.

Candidato concreto preparado: https://github.com/oxigenopuromx-hue/opmx-publisher-guard/pull/39 (DRAFT, sin integrar), commit `9a4f71204198df0afff7d06cdbcd27dec58883b2`. Contiene plugin, guía y prueba reproducible; **no está instalado** y desplegar Guard no lo instala en WordPress.

Instalación propuesta exclusivamente en El Liberal: wp-content/mu-plugins/opmx-publisher-trash-scope.php. Cuenta autenticada2, sitio El Liberal, ruta REST exacta /wp/v2/posts/ID, DELETE con force=false, entrada de otro autor que no esté en trash. Retira únicamente el requisito delete_others_posts durante esa comprobación puntual; conserva los demás requisitos WordPress y limpia el alcance tras callback. No guarda capacidades globales, no cambia roles y no permite purgar/borrado definitivo, otros actores, sitios ni rutas. Retirar el archivo revierte el permiso; por sí solo el plugin nunca cambia posts.

Prueba real en WordPress7.1.5/PHP8.4 aislado: ocho comprobaciones aprobadas, incluidas denegación previa, papelera reversible permitida en alcance, capacidad global ausente, denegación de force/purga y otros verbos/actores/sitios, limpieza posterior. Cero escrituras CMS productivas. La prueba no demuestra instalación productiva.

La instalación ampliaría de forma limitada el acceso de la cuenta Publisher a entradas ajenas. La política de uso del navegador requiere confirmación puntual al efectuar una ampliación de acceso sensible, incluso con autorización general previa de implementación. Se deja el candidato revisable y el issue54 abierto; el código desplegado no elude el rechazo del CMS. Después de confirmar, instalar el archivo, comprobar permisos por lectura y registrar aceptación; cualquier transición real seguirá exigiendo su propuesta y confirmación Telegram habitual.

[Datos](liberal-permission-pending.json).
