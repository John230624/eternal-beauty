import type { Config } from "tailwindcss";

const config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // VOTRE PALETTE ETERNAL BEAUTY
        primary: {
          DEFAULT: "#e1746a", // Coral
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#ff9d78", // Peach
          foreground: "#0c0c0c",
        },
        accent: {
          DEFAULT: "#609579", // Sage Green
          foreground: "#ffffff",
        },
        background: "#f4e7dc", // Beige
        foreground: "#0c0c0c", // Dark

        // Shadcn defaults (à garder)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        "rethink-sans": ["var(--font-rethink-sans)"],
        outfit: ["var(--font-outfit)"],
      },
    },
  },
} satisfies Config;

export default config;
