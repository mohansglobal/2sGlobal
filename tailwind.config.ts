import type { Config } from "tailwindcss";

/**
 * 2S Global Technologies Design System Configuration
 *
 * Single source of truth for colors, typography, spacing, layout sizes,
 * radii, and motion tokens shared across all pages via `@config` in `app/globals.css`.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand & Interactive
        primary: {
          DEFAULT: "#00513B",
          active: "#003828",
          glow: "#1B6B51",
        },
        // Typography / Ink
        ink: "#1E1B17",
        body: {
          DEFAULT: "#4A4641",
          strong: "#1E1B17",
        },
        muted: {
          DEFAULT: "#625E59",
          soft: "#7B7671",
        },
        // Borders & Dividers
        hairline: {
          DEFAULT: "#E8E1DB",
          soft: "#F5F0EB",
          strong: "#CCC5BF",
        },
        // Surfaces & Canvas
        canvas: {
          DEFAULT: "#FFFFFF",
          deep: "#F5F0EB",
        },
        surface: {
          card: "#FAF8F5",
          "card-elevated": "#F3EFEA",
          strong: "#E8E1DB",
        },
        // Foreground Contrast
        on: {
          primary: "#FFFFFF",
          dark: "#FFFFFF",
        },
        // Accents & Semantics
        accent: {
          cyan: "#9B4500",
          violet: "#73332F",
        },
        semantic: {
          error: "#BA1A1A",
          success: "#00513B",
        },
      },

      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
        title: ["var(--font-geist-sans)", "sans-serif"],
        body: ["var(--font-geist-sans)", "sans-serif"],
        caption: ["var(--font-geist-sans)", "sans-serif"],
        code: ["var(--font-geist-mono)", "monospace"],
        button: ["var(--font-geist-sans)", "sans-serif"],
        nav: ["var(--font-geist-sans)", "sans-serif"],
      },

      fontSize: {
        "display-mega": [
          "72px",
          { lineHeight: "1.05", letterSpacing: "-2.16px", fontWeight: "500" },
        ],
        "display-mega-mobile": [
          "32px",
          { lineHeight: "40px", letterSpacing: "-0.96px", fontWeight: "500" },
        ],
        "display-xl": [
          "56px",
          { lineHeight: "1.05", letterSpacing: "-1.68px", fontWeight: "500" },
        ],
        "display-xl-mobile": [
          "32px",
          { lineHeight: "40px", letterSpacing: "-0.96px", fontWeight: "500" },
        ],
        "display-lg": [
          "44px",
          { lineHeight: "1.1", letterSpacing: "-1.32px", fontWeight: "500" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "40px", letterSpacing: "-0.96px", fontWeight: "500" },
        ],
        "display-md": [
          "32px",
          { lineHeight: "1.15", letterSpacing: "-0.96px", fontWeight: "500" },
        ],
        "display-sm": [
          "24px",
          { lineHeight: "1.25", letterSpacing: "-0.5px", fontWeight: "500" },
        ],
        "title-md": [
          "18px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "600" },
        ],
        "title-sm": [
          "16px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "600" },
        ],
        "body-md": [
          "16px",
          { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" },
        ],
        "body-sm": [
          "14px",
          { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" },
        ],
        caption: [
          "13px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" },
        ],
        "caption-uppercase": [
          "12px",
          { lineHeight: "1.4", letterSpacing: "0.88px", fontWeight: "600" },
        ],
        code: [
          "13px",
          { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" },
        ],
        button: [
          "14px",
          { lineHeight: "1", letterSpacing: "0", fontWeight: "500" },
        ],
        "nav-link": [
          "14px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "500" },
        ],
      },

      spacing: {
        // Core Padding / Margin / Gap Scale
        xxs: "4px",
        xs: "8px",
        sm: "12px",
        base: "16px",
        md: "20px",
        lg: "24px",
        xl: "32px",
        xxl: "48px",
        section: "96px",

        // Semantic Component & Layout Sizes
        container: "1200px",
        nav: "64px",
        hero: "680px",
        "control-sm": "32px",
        control: "40px",
        "control-lg": "44px",
        "brand-mark": "28px",
        "icon-sm": "16px",
        "icon-md": "18px",
        icon: "20px",
        "icon-lg": "24px",
        "flag-w": "45px",
        "flag-h": "30px",
      },

      maxWidth: {
        xs: "20rem",
        sm: "24rem",
        md: "28rem",
        lg: "32rem",
        xl: "36rem",
        container: "1200px",
      },

      borderRadius: {
        none: "0px",
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        pill: "9999px",
        full: "9999px",
      },

      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "250ms",
      },

      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },

      backgroundImage: {
        "hero-spotlight":
          "radial-gradient(60% 55% at 50% 48%, rgba(27, 107, 81, 0.12) 0%, rgba(0, 81, 59, 0.05) 42%, rgba(255, 255, 255, 0) 75%)",
        "cta-spotlight":
          "radial-gradient(55% 65% at 50% 50%, rgba(27, 107, 81, 0.1) 0%, rgba(255, 255, 255, 0) 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
