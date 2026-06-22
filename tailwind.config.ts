import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          750: '#1e293b',
          800: '#1a2236',
          850: '#131b2e',
          900: '#0f172a',
          950: '#020617',
        },
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15), transparent)',
        'card-glow': 'radial-gradient(ellipse at center, rgba(99,102,241,0.08), transparent)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px -5px rgba(99,102,241,0.15)',
        'glow': '0 0 40px -10px rgba(99,102,241,0.2)',
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.4)',
        'card-hover': '0 4px 20px -2px rgba(99,102,241,0.2), 0 2px 8px -2px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
