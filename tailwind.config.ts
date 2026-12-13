import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B54A0A', 'on-primary': '#FFFFFF',
        'primary-container': '#FFDBCB', 'on-primary-container': '#341000',
        terracotta: '#C85A17',
        whatsapp: '#15803D', 'on-whatsapp': '#FFFFFF',
        'whatsapp-container': '#E6F4EA', 'on-whatsapp-container': '#003916',
        surface: '#FAF7F2', 'surface-container': '#FFFFFF', 'surface-container-low': '#F3F0EB',
        'on-surface': '#1F1712', 'on-surface-variant': '#5C4F46',
        outline: '#E8E0D5', 'outline-strong': '#C8BEB2',
        warning: '#B45309', error: '#BA1A1A',
      },
      borderRadius: { sm: '6px', DEFAULT: '10px', md: '12px', lg: '16px', xl: '20px', full: '9999px' },
      spacing: {
        'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '12px', 'gutter-lg': '16px',
        'gutter-xl': '24px', section: '32px', 'page-margin': '16px',
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'sans-serif'],
        headline: ['var(--font-jakarta)', 'sans-serif'],
        title: ['var(--font-jakarta)', 'sans-serif'],
        label: ['var(--font-jakarta)', 'sans-serif'],
        body: ['var(--font-vietnam)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['36px', { lineHeight: '42px', letterSpacing: '-0.75px', fontWeight: '800' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg': ['24px', { lineHeight: '30px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['20px', { lineHeight: '26px', letterSpacing: '-0.2px', fontWeight: '700' }],
        'title-lg': ['17px', { lineHeight: '22px', fontWeight: '700' }],
        'title-md': ['15px', { lineHeight: '20px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '600' }],
      },
      transitionDuration: { 'state-change': '120ms' },
    },
  },
  plugins: [],
};
export default config;
