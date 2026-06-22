/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        // Main theme
        primary: "var(--color-primary)",
        "primary-foreground": "var(--color-primary-foreground)",

        secondary: "var(--color-secondary)",
        "secondary-foreground": "var(--color-secondary-foreground)",

        accent: "var(--color-accent)",
        "accent-foreground": "var(--color-accent-foreground)",

        background: "var(--color-background)",
        foreground: "var(--color-foreground)",

        card: "var(--color-card)",
        "card-foreground": "var(--color-card-foreground)",

        popover: "var(--color-popover)",
        "popover-foreground": "var(--color-popover-foreground)",

        muted: "var(--color-muted)",
        "muted-foreground": "var(--color-muted-foreground)",

        border: "var(--color-border)",

        input: "var(--color-input)",

        ring: "var(--color-ring)",

        success: "var(--color-success)",
        "success-foreground": "var(--color-success-foreground)",

        warning: "var(--color-warning)",
        "warning-foreground": "var(--color-warning-foreground)",

        error: "var(--color-error)",
        "error-foreground": "var(--color-error-foreground)",

        destructive: "var(--color-destructive)",
        "destructive-foreground": "var(--color-destructive-foreground)",

        // Brand colors
        "brand-orange": "var(--color-brand-orange)",

        "brand-cinnamon": "var(--color-brand-cinnamon)",

        "conversion-accent": "var(--color-conversion-accent)",

        "trust-builder": "var(--color-trust-builder)",

        "text-secondary": "var(--color-text-secondary)",

        cta: "var(--color-cta)",
      },

      fontFamily: {
        inter: ["Inter", "sans-serif"],

        poppins: ["Poppins", "sans-serif"],

        accent: ["Playfair Display", "serif"],
      },

      boxShadow: {
        warm:
          "0 4px 6px -1px var(--shadow-warm), 0 2px 4px -1px var(--shadow-warm-light)",

        brand: "0 4px 20px var(--shadow-brand)",
      },

      transitionTimingFunction: {
        warm: "cubic-bezier(0.25,0.46,0.45,0.94)",
      },
    },
  },

  plugins: [],
};