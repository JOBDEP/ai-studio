import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#141433",
        navy2: "#22224d",
        ink: "#141433",
        muted: "#5b5b7a",
        line: "#e3e3ee",
        soft: "#f4f4fa",
        accent: "#ffd23f",
        accent2: "#2bd9a0",
        brand: "#4b3cff",
      },
      fontFamily: {
        sans: ["ui-rounded", "\"SF Pro Rounded\"", "\"Segoe UI\"", "system-ui", "-apple-system", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 0 0 #e3e3ee, 0 8px 24px -12px rgba(20,20,51,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
