export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0C0C0C',
          surface: '#161616',
        },
        text: {
          primary: '#E8E8E8',
          secondary: '#A8A8A8',
        },
        accent: {
          default: '#4A90E2',
          hover: '#6FB1F5',
        },
        border: {
          light: '#2A2A2A',
        },
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
