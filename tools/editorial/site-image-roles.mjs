import {IMAGE_ROLE_LIMITS, parseImageRoleCaption, selectImageRoles} from './image-roles.mjs';
import {SITE_MEDIA_DESTINATIONS} from './site-media-contract.mjs';

export function parseSiteImageCaption(caption = '') {
  const ordinary = parseImageRoleCaption(caption);
  const lines = caption.replace(/\r\n?/g, '\n').split('\n');
  const scoped = /^(hero|thumbnail|destacada)\s*,(.*)$/i.exec(lines[0].trim());
  // A normal caption beginning "Hero: ..." remains ordinary prose. The
  // scoped format always uses a comma immediately after the role.
  if (!scoped) {
    return {...ordinary, destinations: null};
  }
  const destinations = scoped[2].replace(/:\s*$/, '').split(',').map(value => value.trim().toUpperCase());
  if (destinations.length === 0 || new Set(destinations).size !== destinations.length ||
      destinations.some(site => site !== 'TODOS' && !SITE_MEDIA_DESTINATIONS.includes(site)) ||
      (destinations.includes('TODOS') && destinations.length !== 1)) {
    throw Error('IMAGE_DESTINATIONS_INVALID');
  }
  return {
    role: scoped[1].toLowerCase() === 'hero' ? 'HERO' : 'FEATURED',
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
