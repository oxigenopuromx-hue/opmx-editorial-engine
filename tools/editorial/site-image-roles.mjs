import {IMAGE_ROLE_LIMITS, parseImageRoleCaption, selectImageRoles} from './image-roles.mjs';
import {SITE_MEDIA_DESTINATIONS} from './site-media-contract.mjs';

export function parseSiteImageCaption(caption = '') {
  const ordinary = parseImageRoleCaption(caption);
  const lines = caption.replace(/\r\n?/g, '\n').split('\n');
  // Interpret only a first-line media directive, never the body/credit.
  // Slash and comma are explicit directive markers; whitespace or colon
  // alone require a known destination first to preserve ordinary captions.
  const first = lines[0].trim();
  const scoped = /^(\/?)(hero|thumbnail|destacada|featured)(?=[\s,:;]|$)(.*)$/i.exec(first);
  if (!scoped || !scoped[3].trim() || scoped[3].trim() === ':') {
    return {...ordinary, destinations: null};
  }
  const tail = scoped[3].trim();
  const explicit = scoped[1] === '/' || /^[,;]/.test(tail);
  const list = tail.replace(/^[,:;]\s*/, '').replace(/:\s*$/, '').trim();
  const knownFirst = /^(OPURO|OPOL|LIBERAL|HORIZONTE|TODOS)(?=[\s,;:]|$)/i.test(list);
  if (!explicit && !knownFirst) return {...ordinary, destinations: null};
  // Allow commas, semicolons, spaces or tabs. Do not silently swallow
  // empty members or malformed/mixed lists.
  const destinations = list.split(/\s*[,;]\s*|\s+/).map(value => value.toUpperCase());
  if (!list || new Set(destinations).size !== destinations.length ||
      destinations.some(site => site !== 'TODOS' && !SITE_MEDIA_DESTINATIONS.includes(site)) ||
      (destinations.includes('TODOS') && destinations.length !== 1)) {
    throw Error('IMAGE_DESTINATIONS_INVALID');
  }
  return {
    role: scoped[2].toLowerCase() === 'hero' ? 'HERO' : 'FEATURED',
    label: lines[0].trim(),
    caption: lines.slice(1).join('\n').trim(),
    destinations,
  };
}

function selectForSite(images, role, site) {
  const byRole = images.filter(image => image.role === role);
  const exact = byRole.filter(image => image.destinations?.includes(site));
  const all = byRole.filter(image => image.destinations?.includes('TODOS'));
  const shared = byRole.filter(image => image.destinations === null);
  const candidates = [exact, all, shared].find(group => group.length) ?? [];
  if (candidates.length > 1) throw Error(`IMAGE_ROLE_CONFLICT:${site}:${role}`);
  return candidates[0];
}

// The verified publication policy supplies destinations. Captions only
// select media and cannot include a site in the publication.
export function selectSiteImageRoles(images, destinations) {
  if (!Array.isArray(images) || images.length > IMAGE_ROLE_LIMITS.images) throw Error('IMAGE_COUNT_INVALID');
  if (!Array.isArray(destinations) || !destinations.length || new Set(destinations).size !== destinations.length ||
      destinations.some(site => !SITE_MEDIA_DESTINATIONS.includes(site))) throw Error('IMAGE_SITE_SCOPE_INVALID');

  const rows = images.map(image => ({...image, ...parseSiteImageCaption(image?.caption ?? '')}));
  if (!rows.some(image => image.destinations !== null)) {
    return {scoped: false, ...selectImageRoles(images)};
  }
  // Reuse the legacy verifier for count, IDs and dimensions without treating
  // labels for different sites as competing global labels.
  selectImageRoles(rows.map(image => ({...image, caption: ''})));
  const defaultHero = rows.find(image => image.role === null);
  const used = new Set();
  const bySite = {};
  for (const site of destinations) {
    const selectedHero = selectForSite(rows, 'HERO', site);
    const hero = selectedHero ?? defaultHero;
    if (!hero) throw Error(`IMAGE_HERO_REQUIRED:${site}`);
    const selectedFeatured = selectForSite(rows, 'FEATURED', site);
    const featured = selectedFeatured ?? hero;
    used.add(hero.id);
    used.add(featured.id);
    bySite[site] = {
      hero: {id: hero.id, method: selectedHero ? 'EXPLICIT_LABEL' : 'INPUT_ORDER'},
      featured: {
        id: featured.id,
        method: selectedFeatured ? 'EXPLICIT_LABEL' : 'DERIVE_FROM_HERO',
        width: IMAGE_ROLE_LIMITS.featuredWidth,
        height: IMAGE_ROLE_LIMITS.featuredHeight,
        prepare: featured.width === IMAGE_ROLE_LIMITS.featuredWidth && featured.height === IMAGE_ROLE_LIMITS.featuredHeight
          ? 'VERIFY_ORIGINAL' : 'EXISTING_FRAMING_PIPELINE',
      },
    };
  }
  return {
    scoped: true,
    status: 'IMAGE_ROLES_SELECTED',
    bySite,
    interiors: rows.filter(image => image.role === null && !used.has(image.id))
      .map(({id, caption}) => ({id, caption})),
  };
}

