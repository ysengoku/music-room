import type { TextStyle } from "react-native";

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const typography = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: fontWeight.bold, letterSpacing: 0.34 },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: fontWeight.bold },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: fontWeight.bold },
  title3: { fontSize: 20, lineHeight: 25, fontWeight: fontWeight.semibold },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: fontWeight.semibold },
  body: { fontSize: 17, lineHeight: 22, fontWeight: fontWeight.regular },
  callout: { fontSize: 16, lineHeight: 21, fontWeight: fontWeight.regular },
  subheadline: { fontSize: 15, lineHeight: 20, fontWeight: fontWeight.regular },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: fontWeight.regular },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: fontWeight.medium },
  labelCaps: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeight.bold,
    letterSpacing: 0.72,
    textTransform: "uppercase",
  },
} as const satisfies Record<string, TextStyle>;
