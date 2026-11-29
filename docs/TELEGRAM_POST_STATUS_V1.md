# Administrar el estado de una nota desde Telegram

Disponible en el receptor existente. Cambia una nota ya guardada en un único CMS; no requiere abrir su paquete.

1. Escribe `/borrador MEDIO ID` o `/papelera MEDIO ID` como mensaje nuevo, directo y separado. Sustituye MEDIO por OPURO, OPOL, LIBERAL o HORIZONTE e ID por el número local de ese WordPress. No uses AMBOS, TODOS ni una lista para estas operaciones.
2. El bot muestra medio, ID, título, URL, estado actual, modificación UTC, acción y consecuencias.
3. Revisa la propuesta y copia el comando completo `/confirmar_estado ps_… HASH`. Vence en cinco minutos. Si cambió la nota, solicita una propuesta nueva.
4. Para cancelar antes del inicio: `/cancelar_estado ps_…`. Para consultar o conciliar una respuesta incierta: `/estado_nota ps_…`. El bot entrega esos comandos con el identificador real; no inventarlos.

`/borrador MEDIO` sin ID conserva el funcionamiento previo: selecciona el resultado de un paquete. `/papelera` mueve a papelera recuperable; no existe borrado permanente en esta ruta. Un ID sin medio nunca selecciona automáticamente un sitio.

Guard conserva actor, recibos reales de propuesta y confirmación, versión y hash revisados, ejecución y resultado. La operación no altera package_id, revisión, request_id ni los recibos originales de Publisher. Una respuesta incierta se concilia leyendo el CMS, sin repetir la transición. La consulta posterior separa la transición registrada del estado actual, porque una persona puede modificar la nota después desde WordPress.

Se comprueban escritores concurrentes y la versión exacta antes de modificar. No se cambia contenido, fotos, clasificación o autor. Un permiso insuficiente del CMS se informa como tal; no autoriza cambiar de credencial, autor o destino para eludirlo.

La confirmación de WordPress y la retirada pública son resultados distintos. OPURO revalida su artículo y portada mediante el mecanismo existente. OPOL conserva su revalidación automática de60segundos; una copia pública puede tardar en desaparecer. El bot informa si la URL sigue visible o la portada todavía la lista. Consultar la operación más tarde vuelve a leer CMS y visibilidad, sin repetir el cambio de estado.

## Permisos observados

El29/11/2026, OPURO y OPOL usan cuentas editor y HORIZONTE una cuenta ehc_editor, con permisos de edición y papelera para notas ajenas. El Liberal usa una cuenta author que puede editar notas ajenas, pero carece de delete_others_posts. Por ello, pasar a borrador está disponible y enviar a papelera una nota institucional de otro autor puede ser rechazado por ese CMS. La ampliación puntual de ese permiso sigue pendiente de confirmación administrativa; no se cambió ningún rol ni se hizo administrador a Publisher.

Evidencia: [aceptación del29/11](operations/issue54-post-status-20261129/acceptance.md).
