import { amber, gray, green, magenta, red, violet, white } from "./palette";

const dark = {
  bgPage: gray.dark[1],
  bgSurface: gray.dark[2],
  bgRaised: gray.dark[3],
  bgSubtle: gray.dark[3],
  bgSelected: violet.dark[3],
  bgSegmentSelected: gray.dark[6],
  bgDanger: red.dark[3],
  bgWarning: amber.dark[3],
  border: gray.dark[6],
  borderControl: gray.dark[9],
  borderSubtle: gray.dark[4],
  textPrimary: gray.dark[12],
  textSecondary: gray.dark[11],
  textOnAction: white,
  brand: violet.dark[9],
  brandText: violet.dark[11],
  accent: magenta.dark[9],
  accentText: magenta.dark[11],
  focusRing: violet.dark[9],
  danger: red.dark[9],
  dangerText: red.dark[11],
  successText: green.dark[11],
  warningText: amber.dark[11],
} as const;

export type ThemeColors = Record<keyof typeof dark, string>;

const light = {
  bgPage: gray.light[1],
  bgSurface: gray.light[2],
  bgRaised: gray.light[1],
  bgSubtle: gray.light[3],
  bgSelected: violet.light[3],
  bgSegmentSelected: gray.light[1],
  bgDanger: red.light[3],
  bgWarning: amber.light[3],
  border: gray.light[6],
  borderControl: gray.light[9],
  borderSubtle: gray.light[4],
  textPrimary: gray.light[12],
  textSecondary: gray.light[11],
  textOnAction: white,
  brand: violet.light[9],
  brandText: violet.light[11],
  accent: magenta.light[9],
  accentText: magenta.light[11],
  focusRing: violet.light[9],
  danger: red.light[9],
  dangerText: red.light[11],
  successText: green.light[11],
  warningText: amber.light[11],
} as const satisfies ThemeColors;

export const colors = { dark, light } as const;

export const shadow = {
  dark: { sheet: "0 -8px 24px rgba(0,0,0,0.5)" },
  light: { sheet: "0 -8px 24px rgba(32,31,41,0.12)" },
} as const;
