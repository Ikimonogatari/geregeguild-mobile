const { palette } = require('./src/theme/tokens');
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        gold: palette.gold,
        'gold-soft': palette.goldSoft,
        'gold-deep': palette.goldDeep,
        charcoal: palette.charcoal,
        ink: palette.ink,
        cream: palette.cream,
        muted: palette.muted,
        success: palette.success,
        danger: palette.danger,
      },
      fontFamily: { heading: ['Bricolage'], sans: ['SpaceGrotesk'] },
    },
  },
};
