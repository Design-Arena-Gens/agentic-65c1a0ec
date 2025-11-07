import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#38e8ff",
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0b728c",
          800: "#0f596e",
          900: "#113f4f"
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(56, 232, 255, 0.25)",
        insetGlow: "inset 0 0 40px rgba(56, 232, 255, 0.2)"
      },
      backgroundImage: {
        "aurora-gradient":
          "radial-gradient(circle at 20% 20%, rgba(56, 232, 255, 0.18), transparent 55%), radial-gradient(circle at 80% 0%, rgba(109, 17, 255, 0.2), transparent 45%), radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0.12), transparent 60%)"
      }
    }
  },
  plugins: []
};

export default config;
