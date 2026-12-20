/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0b0f17',
        surface: '#111827',
        panel: '#161e2e',
        interactive: '#1e293b',
        hairline: '#263244',
        cyan: {
          DEFAULT: '#06b6d4',
          bright: '#22d3ee',
        },
        amber: {
          DEFAULT: '#f59e0b',
          bright: '#fbbf24',
        },
        red: {
          DEFAULT: '#ef4444',
          bright: '#f87171',
        },
        txt: {
          primary: '#f8fafc',
          secondary: '#94a3b8',
          muted: '#64748b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
