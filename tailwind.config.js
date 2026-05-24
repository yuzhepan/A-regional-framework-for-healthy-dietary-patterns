/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        paper: "#f8faf8",
        sage: "#6f8b7a",
        moss: "#435d4b",
        clay: "#b75f3a",
        wheat: "#d7bd7d",
        steel: "#52677a",
      },
      boxShadow: {
        card: "0 16px 40px rgba(23, 32, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
