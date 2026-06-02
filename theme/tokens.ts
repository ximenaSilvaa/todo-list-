import { Platform, TextStyle } from "react-native";

export const colors = {
  brand: "#005BBF",
  brandDeep: "#1D4ED8",
  brandActive: "#1E40AF",
  brandPillBg: "#DBEAFE",
  brandGradient: ["#005BBF", "#1A73E8"] as const,

  tagBlueBg: "#B2C9FE",
  tagBlueText: "#3D5481",
  tagGreenBg: "#89FA9B",
  tagGreenText: "#005320",

  text: "#191C23",
  textSecondary: "#414754",
  textTertiary: "#727785",
  textMuted: "#94A3B8",

  background: "#F9F9FF",
  surface: "#FFFFFF",
  surfaceSoft: "#F2F3FD",
  surfaceFilled: "#E0E2EC",
  surfacePill: "#ECEDF7",

  border: "#E6E8F2",
  borderStrong: "#C1C6D6",

  success: "#006D2C",
  successTint: "rgba(0,109,44,0.05)",

  danger: "#BA1A1A",
  dangerTint: "rgba(255,218,214,0.3)",

  scrim: "rgba(25,28,35,0.4)",

  white: "#FFFFFF",
} as const;

export const accentPalette = [
  "#005BBF",
  "#475E8C",
  "#006D2C",
  "#7C4DFF",
  "#FF5252",
  "#FFAB40",
  "#00BFA5",
] as const;

export const fontFamily = {
  display: "Manrope_800ExtraBold",
  heading: "Manrope_700Bold",
  headingSemi: "Manrope_600SemiBold",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodySemi: "Inter_600SemiBold",
  bodyBold: "Inter_700Bold",
} as const;

export const type = {
  h1: { fontFamily: fontFamily.display, fontSize: 36, lineHeight: 45, letterSpacing: -0.9, color: colors.text },
  h2: { fontFamily: fontFamily.display, fontSize: 30, lineHeight: 36, letterSpacing: -0.75, color: colors.text },
  h3: { fontFamily: fontFamily.heading, fontSize: 24, lineHeight: 32, color: colors.text },
  h4: { fontFamily: fontFamily.heading, fontSize: 20, lineHeight: 28, letterSpacing: -0.5, color: colors.text },
  h5: { fontFamily: fontFamily.heading, fontSize: 18, lineHeight: 28, letterSpacing: -0.45, color: colors.text },
  cardTitle: { fontFamily: fontFamily.heading, fontSize: 16, lineHeight: 20, color: colors.text },
  bodyLg: { fontFamily: fontFamily.body, fontSize: 18, lineHeight: 28, color: colors.textSecondary },
  body: { fontFamily: fontFamily.body, fontSize: 16, lineHeight: 24, color: colors.textSecondary },
  bodySm: { fontFamily: fontFamily.body, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  label: { fontFamily: fontFamily.bodySemi, fontSize: 14, lineHeight: 20, color: colors.text },
  meta: { fontFamily: fontFamily.body, fontSize: 12, lineHeight: 16, color: colors.textSecondary },
  eyebrow: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  tag: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  navLabel: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: "uppercase",
  },
  button: { fontFamily: fontFamily.bodyBold, fontSize: 16, lineHeight: 24, color: colors.white },
} satisfies Record<string, TextStyle>;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  section: 40,
  screenX: 24,
} as const;

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  soft: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 24,
    elevation: 3,
  },
  lifted: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  brand: {
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 6,
  },
} as const;

export function pickAccent(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return accentPalette[sum % accentPalette.length];
}

export const isWeb = Platform.OS === "web";
