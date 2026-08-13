/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D10",
        surface: "#14171C",
        surface2: "#1B1F26",
        line: "#262B33",
        fg: "#F2F4F7",
        muted: "#8B94A3",
        accent: "#5EEAD4",
        accent2: "#FDBA74",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};
