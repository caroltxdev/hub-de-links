import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      keyframes: {
      "gradient-shift": {
        "0%, 100%": { backgroundPosition: "0% center" },
        "50%": { backgroundPosition: "200% center" },
      },
      "shimmer": {
        "0%": { backgroundPosition: "200% center" },
        "100%": { backgroundPosition: "-200% center" },
      },
    },
    animation: {
      "gradient-shift": "gradient-shift 3s ease infinite",
      "shimmer": "shimmer 2.5s linear infinite",
    },
    },
  },
  plugins: [],
} satisfies Config