import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDFCF9',
        forest: '#112620',
        brand: '#14B8A6',
      },
      borderRadius: {
        'bento': '2.5rem',
      }
    },
  },
  plugins: [],
} satisfies Config;