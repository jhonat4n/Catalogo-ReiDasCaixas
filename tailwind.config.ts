import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        vermelho: "#E4312B",
        "vermelho-profundo": "#B8322C",
        dourado: "#FFC629",
        ouro: "#B8862B",
        "marrom-escuro": "#3B2A1E",
        tinta: "#241912",
        creme: "#FDF6EC",
        marfim: "#FAF6F0",
        areia: "#EFE4D3",
        whatsapp: "#16803F",
      },
      fontFamily: {
        titulo: ["var(--font-titulo)", "Georgia", "serif"],
        texto: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        rotulo: "0.22em",
      },
      boxShadow: {
        suave: "0 1px 2px rgba(36, 25, 18, 0.04), 0 8px 24px -12px rgba(36, 25, 18, 0.18)",
        elevada: "0 2px 4px rgba(36, 25, 18, 0.05), 0 24px 48px -20px rgba(36, 25, 18, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
