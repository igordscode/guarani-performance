/**
 * Website references for the official GPL-DAM registry.
 * The registry remains the metadata source of truth; this file only maps
 * implementation slots to their optimized WebP derivatives.
 */
export const damAssets = {
  home: {
    hero: { id: 'GPL-DAM-013', src: '/images/GPL-DAM-013_padel-action-green-court.webp' },
    padel: { id: 'GPL-DAM-022', src: '/images/GPL-DAM-022_padel-racket-balls.webp' },
    gym: { id: 'GPL-DAM-019', src: '/images/GPL-DAM-019_gym-dumbbell-rack.webp' },
    combat: { id: 'GPL-DAM-021', src: '/images/GPL-DAM-021_combat-gloves-bench.webp' },
    academy: { id: 'GPL-DAM-006 V2', src: '/images/GPL-DAM-006_v2_academy-study-equipment.webp' },
  },
  padel: {
    hero: { id: 'GPL-DAM-012', src: '/images/GPL-DAM-012_padel-action-blue-court.webp' },
    betweenMatches: { id: 'GPL-DAM-023', src: '/images/GPL-DAM-023_padel-grip-preparation.webp' },
    productPresentation: { id: 'GPL-DAM-009 V2', src: '/images/GPL-DAM-009_v2_padel-entre-partidos-concept.webp' },
  },
  gym: {
    hero: { id: 'GPL-DAM-014', src: '/images/GPL-DAM-014_gym-seated-dumbbell-press.webp' },
    strength: { id: 'GPL-DAM-018', src: '/images/GPL-DAM-018_gym-loading-barbell.webp' },
    upperLower: { id: 'GPL-DAM-024', src: '/images/GPL-DAM-024_gym-single-arm-row.webp' },
  },
  combat: {
    hero: { id: 'GPL-DAM-017', src: '/images/GPL-DAM-017_combat-female-bag-profile.webp' },
    preparation: { id: 'GPL-DAM-020', src: '/images/GPL-DAM-020_combat-hand-wraps.webp' },
  },
  academy: {
    hero: { id: 'GPL-DAM-025', src: '/images/GPL-DAM-025_academy-study-hero.webp' },
    heroMobility: { id: 'GPL-DAM-001', src: '/images/GPL-DAM-001_academy-recovery-mobility.webp' },
    nutrition: { id: 'GPL-DAM-002', src: '/images/GPL-DAM-002_academy-nutrition-food-flatlay.webp' },
    supplements: { id: 'GPL-DAM-005 V2', src: '/images/GPL-DAM-005_v2_academy-supplements-research.webp' },
    recovery: { id: 'GPL-DAM-015', src: '/images/GPL-DAM-015_academy-recovery-foam-roller.webp' },
  },
} as const;
