import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1f2937',
        muted: '#6b7280',
        panel: '#f8fafc',
        accent: '#1d4ed8'
      }
    }
  },
  plugins: []
} satisfies Config
