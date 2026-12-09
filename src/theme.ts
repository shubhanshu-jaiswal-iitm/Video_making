export const theme = {
  colors: {
    background: "#0d0f18",
    cardBackground: "#171a26",
    primary: "#6366f1",
    secondary: "#ec4899",
    accent: "#38bdf8",
    textPrimary: "#ffffff",
    textSecondary: "#94a3b8",
    textMuted: "#64748b",
  },
  fonts: {
    main: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    code: 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },
  fontSizes: {
    xs: 24,
    sm: 32,
    base: 40,
    lg: 48,
    xl: 64,
    "2xl": 80,
    "3xl": 96,
  },
  spacing: {
    xs: 12,
    sm: 24,
    md: 40,
    lg: 64,
    xl: 96,
  },
  borderRadius: {
    sm: 12,
    md: 24,
    lg: 36,
    full: 9999,
  },
} as const;

export type Theme = typeof theme;
