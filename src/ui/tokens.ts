export const colors = {
  surface: "#FBF8F3",
  surfaceSunk: "#F3ECE2",
  surfaceRaised: "#FFFFFF",
  hairline: "#E7DECF",
  ink: "#1C1815",
  inkSoft: "#6B6155",
  accent: "#D6552B",
  accentPress: "#B5451F",
  accentSoft: "#FBEFE8",
  fit: "#3F7D52",
  fitSoft: "#E6EFE7",
  over: "#B7791F",
  overSoft: "#FBF1DD",
  danger: "#B23B3B",
  dangerSoft: "#FBEAEA",
  white: "#FFFFFF"
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999
} as const;

export const typography = {
  display: {
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 39
  },
  price: {
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 31
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 26
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22
  },
  body: {
    fontSize: 15,
    fontWeight: "400",
    lineHeight: 23
  },
  small: {
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 18
  },
  meta: {
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 15
  }
} as const;

export const layout = {
  contentMaxWidth: 600,
  mobileMargin: 20,
  tabletBreakpoint: 768,
  desktopBreakpoint: 1024
} as const;

export const shadows = {
  card: {
    elevation: 1,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2
  },
  sheet: {
    elevation: 4,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16
  }
} as const;
