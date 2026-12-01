# Issue 38 — portada principal OPURO

Estado: **ACTIVE_VERIFIED**, 1 de diciembre de 2026, hora de Ciudad de México. Implementación activada; no se publicó una nota de prueba ni se alteró una publicación para demostrar la exclusión.

## Uso

Dentro de `/nuevo`, antes de `/listo`, enviar una orden independiente:

- `/opciones portada-general OPURO excluir`: impide aparecer en la portada principal.
- `/opciones portada-general OPURO incluir`: permite aparecer; no garantiza una posición.
- `/opciones portada-general OPURO conservar`: omite el cambio y conserva el valor existente del CMS.

La opción también está disponible en la sesión de recuperación abierta por `/abrir`, antes de confirmar su vista. Es independiente de `/opciones portada OPURO ...`, que controla portadas de categorías. No cambia destinos, estado de publicación ni URL. Sólo una elección directa acreditada por Guard puede producir el booleano PUBLICACION.OPURO.EXCLUIR_PORTADA_GENERAL. false se conserva como valor explícito; ausencia no se convierte en false.

## Liberación coordinada

Guard PR49 integrado: 9e2bd1ad879ca40caba3f889f74077de5d615e1d en release/production. Hostinger mostró «Se ha completado», despliegue 01a232a2-1942-7225-bc5a-2b2bcad28f5e, 1m8s, 11:24 CDMX. Integración automática existente, sin GitHub Actions.

| Componente | Versión activa verificada |
|---|---|
| Shared 4o7K5TmKc7joScqB | 4baab165-11c8-41a8-8dec-07d086a234cf |
| MCP bnzVMNkZuGO1GQCZ | adad04f2-3024-4b66-9fcf-21b0e4b05978 |
| Receptor OSi8AcnzLlI0csRu | e4b7e192-d126-4652-9531-9e7e1bb16b1a |
| Formulario Mt7ts2EGPbyaTC2o | 04ea731f-181c-47e0-9794-2e922aca40b9, sin cambios |
| qBmLf0DmcMSfuWvm | 355d529f-8bd6-4f58-8ba4-4cd19d8ac658 |
| C4hk6fQQomueYC8f | 1eca0334-b3af-45d9-ac80-341e99a09faa |
| lgh8mpDLuJHTVCKk | 130b5033-3389-40dc-bd5c-0d8e47529a8c |

Fingerprints de los grafos Shared y MCP: b523e76d520248a95e5b2ed5d974cc942eea6a8a31b86fdaaed01cbe8e6ec22c y f5433cdc6f26ded95ed77f52142838513712fef8ebf9f726e9f0b320daab69ed. Manifest de escritores completo versionado en Guard.

Motor único 6ae9095256948191b33f1e023fbfbf8b actualizado conservando íntegro el prompt previo y sus tres eventos. Helper, contrato e instrucciones fijados a Engine e8a4ae1161cebdc24ce2f3a5fc69e63310a1357c. No se añadió consumidor ni horario.

## Comportamiento y comprobación

Elecciones inmutables por revisión, comprobación de propietario/ciclo/lease/receipt y replay. Guard proyecta home_placement en el inventario auténtico; /estado y la vista incluyen la decisión. Una CREATE fallida reabierta hereda la elección acreditada hasta que exista una publicación/borrador registrado. No se traslada esa orden a un UPDATE posterior sin una elección nueva.

CREATE aplica applyHomePlacementInventory; PREVIEW UPDATE aplica applyHomePlacementToUpdatePayloads al payload antes de su confirmación. Una UPDATE ya confirmada usa su payload guardado intacto. MCP y Shared consultan una prueba auténtica de Guard antes de escribir; omitir un campo en MASTER no elude una orden activa. Sólo OPURO escribe meta.oxpuro_exclude_home y exige igualdad estricta del booleano leído después.

Pruebas aprobadas: npm test y sintaxis de 151 archivos; 5 grupos Node/HTTP; 24 grupos MariaDB 11.8.9 con concurrencia de ocho operaciones; 3 casos adicionales contra los lectores SQL reales de alcance original/LITERAL; 15 casos de cuerpos exactos de nodos; 7 casos del preflight estático completo; compilación de 292 Code nodes y conexiones de cuatro grafos. Cubren true/false/omisión, identidad/actor/revisión, sustitución, UPDATE, herencia/reapertura publicada y rollback. No hubo publicaciones de fixtures.

Lectura CMS autenticada de OPURO10643 comprobó meta.oxpuro_exclude_home=true como booleano real, separada de la lista de exclusión de categorías; sólo lectura. Probe115964 devolvió HTTP200/HOME_PLACEMENT_UNCHANGED, sin autorización/escrituras. Probe115965 devolvió RUNTIME_OBSERVED, versionsMatch=true y noActiveN8nWriters=true con los seis escritores exactos del manifest. Lectura posterior confirmó los tres workflows publicados y sameAsDraft=true. Diagnóstico v8wp9zbZv9KxTL9y restaurado exactamente e inactivo.

Límite de aceptación: la activación y las barreras están verificadas; no se afirma una prueba editorial de una nueva orden real /opciones portada-general seguida de exclusión de una nota publicada. La primera orden real debe conservar su readback; no se inventó una para cerrar mantenimiento.

## Reversión

Si fuera necesaria, restaurar Guard f520e540db32a662e7a33a355a15bbce276b1c5d (conserva arreglos de cola93), Shared f2ab200e-1963-48eb-898f-3de60ce97ddf, MCP16c72797-c70c-4cf4-9924-dfd741765948 y receptor1bdc0103-12cf-4fef-96c4-f5be3013163e; retirar sólo el prefijo de portada del Motor. Mantener tablas, elecciones, auditorías y publicaciones. No rearmar eventos ni reenviar notas al revertir.

## Lecturas finales de compatibilidad CMS

Ejecución116058: GET https://cms.oxigenopuro.com.mx/wp-json/oxpuro/v1/home devolvió HTTP200; el inventario general no contiene10643. Ejecución116059: GET https://cms.oxigenopuro.com.mx/wp-json/oxpuro/v1/categories/hidalgo/home?page=1 devolvió HTTP200 y sí contiene10643. Son lecturas del contenido existente; la ausencia en portada general por sí sola no prueba la causa de exclusión. El metadato booleano ya se había leído de forma autenticada; no se cambió. Un intento previo contra el dominio frontend (no el CMS) devolvió403 y no se tomó como evidencia de portada; las lecturas correctas usan el host CMS definido por Shared. Diagnóstico restaurado de nuevo exactamente e inactivo tras estas lecturas.

Regresión de la ruta sin opción: el paquete real ya autorizado de issue93 completó PUBLISH/AMBOS en los grafos nuevos, OPURO11502/OPOL4348, recibo SHA validado, TelegramSENT y ATTEMPT_COMPLETED. Conservó ausencia de home_placement y no se le fabricó una elección. Este resultado comprueba la compatibilidad de publicación ordinaria; no sustituye el ensayo editorial futuro de excluir/incluir.
