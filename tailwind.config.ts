import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fafbfc",
        foreground: "#1a2b1a",
        primary: {
          DEFAULT: "var(--color-primary)",
          soft: "var(--color-primary-soft)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          deep: "var(--color-accent-deep)",
          soft: "var(--color-accent-soft)",
        },
        muted: "#4b5563",
        surface: {
          DEFAULT: "#f2f4f7",
          warm: "#eef1f5",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
        urdu: ["Jameel Noori Nastaleeq", "Urdu Typesetting", "Noto Nastaliq Urdu", "Noto Naskh Arabic", "Tahoma", "serif"],
      },
      boxShadow: {
        soft: "0 18px 50px color-mix(in srgb, var(--color-primary) 8%, transparent)",
        glow: "0 8px 30px color-mix(in srgb, var(--color-accent) 15%, transparent)",
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "22px",
      }
    },
  },
  plugins: [],
};
export default config;
