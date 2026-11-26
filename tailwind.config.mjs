/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      // Design tokens: see DESIGN.md
      colors: {
        // Cyan accent: only what the cursor targets (hover, keyboard focus),
        // the ❯ cursor and award badges
        accent: "#00E5FF",
      },
      fontFamily: {
        // Titles, navigation, tabs, tags, buttons
        display: ['"VCR"', "monospace"],
        // Long texts: About Me, card excerpts, game pages
        reading: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
