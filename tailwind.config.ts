import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F33",
        emerald: "#0FA66E",
        cream: "#F5F8F7",
      },
      boxShadow: {
        soft: "0 12px 40px rgba(11, 31, 51, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
