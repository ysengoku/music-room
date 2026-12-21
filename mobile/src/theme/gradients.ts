export const gradient = {
  action: "linear-gradient(135deg, #7c3aed 0%, #c620d3 100%)",
  progress: "linear-gradient(90deg, #7c3aed 0%, #c620d3 100%)",
} as const;

export const glow = {
  dark: {
    violet:
      "linear-gradient(170deg, rgba(124,58,237,0.80) 0%, rgba(124,58,237,0.32) 35%, rgba(124,58,237,0.10) 65%, rgba(124,58,237,0) 100%)",
    magenta:
      "linear-gradient(200deg, rgba(198,32,211,0.38) 0%, rgba(198,32,211,0.10) 35%, rgba(198,32,211,0) 60%)",
  },
  light: {
    violet:
      "linear-gradient(170deg, rgba(124,58,237,0.26) 0%, rgba(124,58,237,0.11) 35%, rgba(124,58,237,0.04) 65%, rgba(124,58,237,0) 100%)",
    magenta:
      "linear-gradient(200deg, rgba(198,32,211,0.16) 0%, rgba(198,32,211,0.05) 35%, rgba(198,32,211,0) 60%)",
  },
} as const;
