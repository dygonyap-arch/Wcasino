/**
 * Design Tokens Base
 * 
 * A central source of truth for all design tokens used across the application.
 * This file is imported into tailwind.config.js to generate CSS utility classes.
 */
export const tokens = {
  colors: {
    casino: {
      bg: 'rgb(var(--color-bg-main) / <alpha-value>)',
      surface: 'rgb(var(--color-bg-surface) / <alpha-value>)',
      surfaceLight: 'rgb(var(--color-bg-surface-light) / <alpha-value>)',
      gold: 'rgb(var(--color-accent-primary) / <alpha-value>)',
      goldHover: 'rgb(var(--color-accent-hover) / <alpha-value>)',
      red: '#E53935',
      blue: '#1E88E5',
      green: '#43A047',
      border: 'rgb(var(--color-border-main) / <alpha-value>)'
    },
    background: 'rgb(var(--color-bg-base) / <alpha-value>)',
    foreground: 'rgb(var(--color-text-main) / <alpha-value>)',
    muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
    accent: 'rgb(var(--color-accent-primary) / <alpha-value>)',
    'accent-hover': 'rgb(var(--color-accent-hover) / <alpha-value>)',
    'on-accent': 'rgb(var(--color-text-on-accent) / <alpha-value>)'
  },
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
    }
  },
  spacing: {
    // Standard spacing overrides could be added here
  },
  borderRadius: {
    // Custom radii
  },
  shadows: {
    // Custom shadows setup
  }
};

export default tokens;
