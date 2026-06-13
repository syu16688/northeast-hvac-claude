/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0A66C2', light: '#1680E0', dark: '#084A8E' },
        accent: { DEFAULT: '#E87722', light: '#F0963F' },
        canvas: '#FFFFFF',
        surface: { DEFAULT: '#F5F7FA', cool: '#EEF4FA', warm: '#FEF7F2' },
        ink: { DEFAULT: '#1C2833', muted: '#5D6D7E' },
        emergency: '#DC2626',
      },
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'] },
      maxWidth: { content: '1200px' },
    },
  },
  plugins: [],
}
