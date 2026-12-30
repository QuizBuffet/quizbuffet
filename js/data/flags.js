// The flag quiz's rules (see "Flag quiz" in CLAUDE.md). Pure data.
// LOOKALIKE: groups of flags people mix up; a question takes its wrong choices from the right
// flag's group first, then from its region, then from anywhere. Every code must be in WORLD_FLAGS
// (the build checks it).
export const FQ = {
  PATH: '/skills/flags/',
  ROUND: 10,
  DIR: '/icons/world-flags/',
  MODES: ['name', 'find'],
  // "all" first, then the UN M49 regions as steps
  REGIONS: ['all', 'africa', 'americas', 'asia', 'europe', 'oceania'],
  LOOKALIKE: [
    ['td', 'ro', 'ad', 'md'],
    ['id', 'mc', 'pl', 'sg'],
    ['ie', 'ci', 'it', 'in', 'ne'],
    ['nl', 'lu', 'fr', 'ru', 'rs', 'si', 'sk', 'hr'],
    ['au', 'nz', 'fj', 'tv'],
    ['sn', 'ml', 'gn', 'cm', 'gh'],
    ['co', 'ec', 've'],
    ['no', 'is', 'fi', 'dk', 'se'],
    ['qa', 'bh'],
    ['jo', 'ps', 'sd', 'ae', 'kw'],
    ['eg', 'sy', 'iq', 'ye'],
    ['ht', 'li'],
    ['ee', 'bw', 'ar', 'sv', 'ni', 'hn', 'gt'],
    ['us', 'lr', 'my'],
    ['tr', 'tn', 'dz', 'pk', 'mr'],
    ['cn', 'vn', 'kp'],
    ['at', 'lv', 'lb', 'pe', 'ca'],
    ['bd', 'jp', 'pw'],
    ['de', 'be', 'ug'],
    ['gw', 'st', 'cv', 'gq'],
    ['cd', 'cg', 'tz', 'za'],
    ['ke', 'ss', 'mw'],
  ],
};
