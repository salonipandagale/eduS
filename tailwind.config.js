
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        edus: {
          navy: "#101D32",
          dark: "#0B1424",
          blue: "#1D3557",
          gold: "#C5A46D",
          goldLight: "#E3D2B2",
          ivory: "#FAF9F6",
          grey: "#F3F5F8",
          text: "#202938",
          muted: "#727D8C",
          border: "#E5E8ED",
        },
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },

      boxShadow: {
        soft: "0 8px 30px rgba(16, 29, 50, 0.07)",
        card: "0 15px 45px rgba(16, 29, 50, 0.10)",
        gold: "0 8px 25px rgba(197, 164, 109, 0.20)",
      },

      maxWidth: {
        site: "1240px",
      },

      letterSpacing: {
        luxury: "0.18em",
      },
    },
  },
  plugins: [],
};
