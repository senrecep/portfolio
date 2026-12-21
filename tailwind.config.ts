import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const token = (name: string): string => `hsl(var(--${name}) / <alpha-value>)`;

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem" },
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Noto Sans",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        background: token("background"),
        foreground: token("foreground"),
        panel: { DEFAULT: token("panel"), 2: token("panel-2") },
        line: { DEFAULT: token("line"), strong: token("line-strong") },
        dim: token("dim"),
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
      },
      letterSpacing: {
        display: "-0.04em",
      },
      transitionTimingFunction: {
        "out-expo": "var(--ease-out-expo)",
      },
      keyframes: {
        // Entrance for decoration only (never the LCP headline).
        fade: { from: { opacity: "0" } },
        pop: {
          from: { opacity: "0", transform: "translateY(5px) scale(0.94)" },
        },
        beat: {
          "0%, 80%, 100%": { transform: "scale(1)", opacity: "1" },
          "88%": { transform: "scale(1.9)", opacity: "0.6" },
        },
        ring: {
          "0%": { opacity: "0.7", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(1.18, 1.5)" },
        },
        ticker: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        fade: "fade 0.7s var(--ease-out-expo) both",
        pop: "pop 0.45s var(--ease-pop) both",
        beat: "beat 2.8s ease-in-out infinite",
        ring: "ring 3.2s ease-out infinite",
        ticker: "ticker 38s linear infinite",
        blink: "blink 2s ease-in-out infinite",
      },
    },
  },
  plugins: [animate, typography],
} satisfies Config;

export default config;
