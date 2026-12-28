// Illustrations live in src/assets/art/, named as in qsecai-image-prompts.md
// (for example area-01-drones.png). A file is found by its name without the
// extension, so adding or replacing one needs no code change. When a file is
// missing, the component that asked for it draws a woven lattice instead.

import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  byName.set(name, mod.default);
}

export function getArt(name: string | undefined): ImageMetadata | undefined {
  return name ? byName.get(name) : undefined;
}

/** Silk colours, as hex, for drawing (SVG fills, canvas). */
export const silk = {
  ink: '#01153A',
  cobalt: '#0B4FB3',
  violet: '#4A1FB0',
  rani: '#A3124F',
  peacock: '#00566E',
  leaf: '#0B6B5E',
  brick: '#8E2A12',
  zari: '#F2B632',
  ground: '#F3F1FA',
} as const;
export type Tone = keyof typeof silk;

/** The silk behind each research theme's colour, for its illustration's fallback. */
export const themeTone: Record<'blue' | 'azure' | 'violet' | 'gold', Tone> = {
  blue: 'cobalt',
  azure: 'peacock',
  violet: 'violet',
  gold: 'rani',
};
