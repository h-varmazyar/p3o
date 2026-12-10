import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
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
        // Brand tokens
        brand: {
          navy: {
            50: "#eefaf8",
            100: "#d8f0ed",
            200: "#b8d4d1",
            300: "#8aadaa",
            400: "#6b8f8c",
            500: "#527370",
            600: "#3f5a58",
            700: "#334847",
            800: "#2a3030",
            900: "#1f2424",
            950: "#141818",
          },
          blue: {
            50: "#e6faf9",
            100: "#ccf3f1",
            200: "#99e6e3",
            300: "#5fd4d0",
            400: "#2ec4c0",
            500: "#26b0b0",
            600: "#1e9696",
            700: "#1a7879",
            800: "#175f60",
            900: "#144e4f",
            950: "#0c3233",
          },
        },
        // Landing page colors
        landing: {
          "bg-dark": "#061f21",
          "bg-darker": "#041618",
          "bg-light": "#f4f8f8",
          border: "#d7e3e3",
          "text-primary": "#061f21",
          "text-body": "#3d5658",
          "text-muted": "#5a7274",
          accent: "#26b0b0",
          "accent-hover": "#1e9696",
          "accent-light": "#7bdcb5",
          "success-dot": "#00d084",
        },
        // Shadcn/Radix compatibility
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(20, 78, 79, 0.12)",
        "card-dark": "0 4px 28px -4px rgba(0, 0, 0, 0.55), 0 0 24px -8px rgba(38, 176, 176, 0.12)",
        glow: "0 0 20px rgba(38, 176, 176, 0.35)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "12px",
        "2xl": "16px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(38, 176, 176, 0)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(38, 176, 176, 0.25)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
