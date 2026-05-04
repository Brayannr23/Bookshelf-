// ============================================================
// styles.js — Shared StyleSheet
// All screens import from here so colors and spacing stay
// consistent across the whole app.
// ============================================================

import { StyleSheet, Platform } from 'react-native';

// ── Design Tokens ─────────────────────────────────────────
// Change these to restyle the entire app at once.
export const COLORS = {
  bg:         '#0F0E17',   // near-black background
  surface:    '#1A1828',   // card / panel background
  surfaceAlt: '#231F35',   // slightly lighter surface
  border:     '#2E2A45',   // subtle borders
  accent:     '#E8C547',   // golden yellow — primary accent
  accent2:    '#FF6B6B',   // coral — secondary accent
  text:       '#FFFFFE',   // primary text
  textMuted:  '#A7A3C0',   // secondary / muted text
  textDim:    '#5C5880',   // very muted text
  success:    '#6BCB77',   // green
  error:      '#FF6B6B',   // red / coral
};

export const FONTS = {
  display: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  body:    Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif',
  mono:    Platform.OS === 'ios' ? 'Courier New' : 'monospace',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ── Shared Styles ─────────────────────────────────────────
export const shared = StyleSheet.create({

  // Full-screen container
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  // Centered container (for loading / error states)
  centered: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },

  // Standard content padding
  content: {
    padding: SPACING.md,
  },

  // Page title
  title: {
    fontFamily: FONTS.display,
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 0.5,
  },

  // Section subtitle
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
  },

  // Error message text
  errorText: {
    fontFamily: FONTS.body,
    fontSize: 15,
    color: COLORS.error,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Retry / action button
  retryBtn: {
    marginTop: SPACING.md,
    paddingVertical: 10,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.accent,
    borderRadius: 8,
  },

  retryBtnText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.bg,
  },

  // Input field
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: FONTS.body,
    color: COLORS.text,
  },

  // Primary button
  primaryBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },

  primaryBtnText: {
    fontFamily: FONTS.body,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.bg,
  },

  // Disabled button state
  disabledBtn: {
    backgroundColor: COLORS.border,
  },

  // Tag / badge pill
  tag: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },

  tagText: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: COLORS.textMuted,
  },
});
