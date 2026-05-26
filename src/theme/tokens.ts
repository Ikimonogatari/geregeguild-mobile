export const palette = {
  gold:     '#C5A059',
  goldSoft: '#E0C794',
  goldDeep: '#8E6F32',
  charcoal: '#1A1A1A',
  ink:      '#0A0A0A',
  paper:    '#FFFFFF',
  cream:    '#F6F1E7',
  muted:    '#8B8B8B',
  success:  '#5EA66B',
  danger:   '#C4564B',
} as const;

export const fonts = {
  heading: 'Bricolage',
  body:    'SpaceGrotesk',
} as const;

export const radii  = { sm: 8, md: 12, lg: 20, pill: 999 } as const;
export const motion = { tapDuration: 120, celebrate: 600, rankUp: 1400 } as const;

// Required for CJS callers such as tailwind.config.js
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
module.exports = { palette, fonts, radii, motion };
