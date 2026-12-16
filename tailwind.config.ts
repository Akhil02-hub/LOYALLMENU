import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F7F6F1',
          subtle: '#EFECE4',
          deep: '#E6E2D8',
        },
        forest: {
          DEFAULT: '#173B31',
          hover: '#102B23',
          deep: '#0E241E',
          mid: '#235144',
          soft: '#E5ECE9',
          tint: '#EFF4F2',
        },
        charcoal: {
          DEFAULT: '#202421',
          soft: '#343A36',
        },
        amberbrand: {
          DEFAULT: '#D99A58',
          light: '#E8BC8A',
          dark: '#8E5B23',
          soft: '#FBF2E7',
        },
        muted: {
          DEFAULT: '#575D58', // >= 6:1 contrast on #F7F6F1 and #FFFFFF (WCAG AA)
          subtle: '#777D78',  // For decorative markers, placeholders, and non-body hints
        },
        line: {
          DEFAULT: '#E7E8E2',
          strong: '#CFD2C9',
          dark: 'rgba(247, 246, 241, 0.16)',
        },
        diet: {
          veg: '#1E7E45',
          nonveg: '#A83226',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.35rem, 4.4vw, 3.85rem)', { lineHeight: '1.06', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(1.9rem, 3.3vw, 2.9rem)', { lineHeight: '1.1', letterSpacing: '-0.028em' }],
        'display-md': ['clamp(1.5rem, 2.4vw, 2.15rem)', { lineHeight: '1.16', letterSpacing: '-0.022em' }],
        'display-sm': ['clamp(1.2rem, 1.6vw, 1.45rem)', { lineHeight: '1.25', letterSpacing: '-0.016em' }],
      },
      boxShadow: {
        device: '0 24px 60px -18px rgba(23, 59, 49, 0.22), 0 8px 20px -10px rgba(32, 36, 33, 0.12)',
        'device-sm': '0 14px 36px -14px rgba(23, 59, 49, 0.18), 0 4px 12px -6px rgba(32, 36, 33, 0.08)',
        'device-dark': '0 28px 64px -18px rgba(0, 0, 0, 0.48), 0 6px 16px -6px rgba(0, 0, 0, 0.3)',
        panel: '0 1px 2px rgba(32, 36, 33, 0.04)',
      },
      maxWidth: {
        container: '1280px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
