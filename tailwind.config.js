/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.js"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#0B2318", deep: "#06140D", mid: "#133626" },
        lime: { DEFAULT: "#B7E01A", soft: "#D6EE7A", olive: "#7CB510" },
        bone: { DEFAULT: "#F4F2EA", warm: "#EAE6D8" },
        ink: "#0A0F0B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: { label: "0.28em" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 40s linear infinite" },
    },
  },
  plugins: [],
};
