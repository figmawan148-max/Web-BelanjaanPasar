import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        brand: {
          950: "var(--color-brand-950)",
          800: "var(--color-brand-800)",
          600: "var(--color-brand-600)",
          sage: "var(--color-brand-sage)",
          gold: "var(--color-brand-gold)",
        },

        page: "var(--color-page)",

        surface: {
          DEFAULT: "var(--color-surface)",
          muted: "var(--color-surface-muted)",
          dark: "var(--color-surface-dark)",
        },

        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          inverse: "var(--color-text-inverse)",
        },

        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
        },
      },

      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },

      maxWidth: {
        container: "var(--container-max)",
      },

      borderRadius: {
        card: "var(--radius-card)",
        xl: "var(--radius-xl)",
      },

      boxShadow: {
        card: "var(--shadow-card)",
        hover: "var(--shadow-hover)",
      },

      transitionDuration: {
        fast: "200ms",
        normal: "300ms",
        slow: "600ms",
      },
    },
  },
};
