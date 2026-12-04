/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff4ed", 100: "#ffe6d5", 200: "#ffc9a8",
          300: "#ffa36f", 400: "#fb8245", 500: "#f36b2b",
          600: "#e65316", 700: "#bf3e12", 800: "#983418", 900: "#7a2d17"
        },
        ink: "#17191d",
        paper: "#f7f7f5",
        surface: "#ffffff",
        muted: "#73777f",
        line: "#e7e7e4"
      },
      fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] },
      boxShadow: {
        soft: "0 12px 40px rgba(23,25,29,.07)",
        lift: "0 20px 50px rgba(23,25,29,.12)"
      },
      borderRadius: { "4xl": "2rem" },
      maxWidth: { content: "1280px" }
    }
  },
  plugins: []
};
