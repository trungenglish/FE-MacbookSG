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
          DEFAULT: "#FF5A00",
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#FF5A00",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12"
        },
        ink: "#141416",
        paper: "#F5F5F7",
        surface: "#FFFFFF",
        muted: "#52525B",
        line: "#E4E4E7",
        success: "#166534",
        warning: "#92400E",
        danger: "#BA1A1A"
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Be Vietnam Pro", "sans-serif"],
        sans: ["Be Vietnam Pro", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      boxShadow: {
        soft: "0 8px 24px -8px rgba(20,20,22,.10)",
        lift: "0 16px 36px -12px rgba(20,20,22,.14)"
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "2px",
        md: "6px",
        lg: "8px",
        full: "9999px"
      },
      maxWidth: { content: "1320px" },
      spacing: { "18": "4.5rem", "22": "5.5rem" },
      transitionTimingFunction: {
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)"
      }
    }
  },
  plugins: []
};
