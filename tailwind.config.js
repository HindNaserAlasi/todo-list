/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // مهم لتفعيل زر Dark Mode
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",
        secondary: "#facc15",
        lightBg: "#f1f5f9",
        lightCard: "#ffffff",
        lightText: "#111827",
        darkBg: "#0f172a",
        darkCard: "#1e293b",
        darkText: "#e2e8f0",
      },
    },
  },
  plugins: [],
};
