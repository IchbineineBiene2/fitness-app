/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        light: {
          background: "#fafafa",
          foreground: "#0a0a0a",
          card: "#ffffff",
          "card-foreground": "#0a0a0a",
          popover: "#ffffff",
          "popover-foreground": "#0a0a0a",
          primary: "#0066ff",
          "primary-foreground": "#ffffff",
          secondary: "#00d4aa",
          "secondary-foreground": "#ffffff",
          success: "#00d4aa",
          "success-foreground": "#ffffff",
          warning: "#ff9500",
          "warning-foreground": "#ffffff",
          muted: "#f5f5f5",
          "muted-foreground": "#737373",
          accent: "#f5f5f5",
          "accent-foreground": "#0a0a0a",
          destructive: "#ff3b30",
          "destructive-foreground": "#ffffff",
          border: "#e5e5e5",
          ring: "#0066ff",
          "input-background": "#ffffff",
          "switch-background": "#e5e5e5",
          "chart-1": "#0066ff",
          "chart-2": "#00d4aa",
          "chart-3": "#a855f7",
          "chart-4": "#ff9500",
          "chart-5": "#ff3b30"
        },
        dark: {
          background: "#09090b",
          foreground: "#fafafa",
          card: "#141417",
          "card-foreground": "#fafafa",
          popover: "#141417",
          "popover-foreground": "#fafafa",
          primary: "#ffffff",
          "primary-foreground": "#111111",
          secondary: "#14b8a6",
          "secondary-foreground": "#041b1a",
          success: "#14b8a6",
          "success-foreground": "#041b1a",
          warning: "#f59e0b",
          "warning-foreground": "#2b1700",
          muted: "#27272a",
          "muted-foreground": "#a1a1aa",
          accent: "#27272a",
          "accent-foreground": "#fafafa",
          destructive: "#7f1d1d",
          "destructive-foreground": "#fecdd3",
          border: "#2f2f35",
          ring: "#93c5fd",
          "input-background": "#1a1a1f",
          "switch-background": "#3f3f46",
          "chart-1": "#93c5fd",
          "chart-2": "#2dd4bf",
          "chart-3": "#c084fc",
          "chart-4": "#f59e0b",
          "chart-5": "#f87171"
        }
      },
      borderRadius: {
        sm: "12px",
        md: "14px",
        lg: "16px",
        xl: "20px"
      }
    }
  },
  plugins: []
};
