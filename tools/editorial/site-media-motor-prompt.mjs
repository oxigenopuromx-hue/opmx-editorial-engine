const LEGACY_IMAGE_SECTION = 'IMÁGENES #62 — PRIORIDAD PARA CREATE:';
const SITE_IMAGE_SECTION = 'IMÁGENES POR MEDIO — PRIORIDAD PARA CREATE CON CAPTIONS POR MEDIO:';

export function buildSiteMediaMotorPrompt(prompt, engineCommit) {
  if (typeof prompt !== 'string' || !/^[a-f0-9]{40}$/.test(engineCommit ?? '') ||
      prompt.split(LEGACY_IMAGE_SECTION).length !== 2 || prompt.includes(SITE_IMAGE_SECTION)) {
    throw Error('SITE_MEDIA_MOTOR_PROMPT_BASE_UNCONFIRMED');
  }
  const line = prompt.split('\n').find(item => item.startsWith(LEGACY_IMAGE_SECTION));
  if (!line || !line.includes('docs/MOTOR_IMAGES_V1.md') || !line.includes('UPDATE mantiene su protocolo vigente')) {
    throw Error('SITE_MEDIA_MOTOR_PROMPT_BASE_UNCONFIRMED');
  }
  const pin = `oxigenopuromx-hue/opmx-editorial-engine@${engineCommit}`;
  const instructions = [
    `${SITE_IMAGE_SECTION} Si la primera línea de un caption de imagen del inventario autenticado comienza con Hero, Destacada o Thumbnail seguidos de coma, aplica íntegramente docs/MOTOR_IMAGES_BY_SITE_V1.md de ${pin} antes de preparar imágenes. Ejecuta tools/editorial/site-image-roles.mjs y tools/editorial/site-media-delivery.mjs y sus imports desde el mismo commit. Esta extensión modifica sólo la selección, preparación y envío de imágenes de ese CREATE. Las exigencias originales de procedencia, SHA256, JPEG, encuadre, imágenes generadas, pies y créditos de IMÁGENES #62 siguen vigentes.`,
    'La preparación resultante reemplaza el MASTER y el par nativo Hero/Destacada para la única validación y el único envío. Conserva IMAGENES.POR_MEDIO y MEDIA_POR_MEDIO en el mismo MASTER. Conserva los interiores asignados, la política original, el request_id, el modo LITERAL o EDITORIAL y los destinos autenticados. Registra y reporta la causa exacta si falta un JPEG o hay conflicto. Nunca elijas una sustitución sin respaldo ni vuelvas a enviar si el resultado es incierto.',
    'En CREATE sin captions por medio y en UPDATE rige el apartado IMÁGENES #62 sin cambios.',
  ].join('\n');
  return prompt.replace(line, () => `${instructions}\n\n${line}`);
}
