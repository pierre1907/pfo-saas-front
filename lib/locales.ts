export const LOCALES = [
  { code: "fr", label: "Français", flag: "/flags/fr.svg" },
  { code: "en", label: "English", flag: "/flags/us.svg" },
  { code: "wo", label: "Wolof", flag: "/flags/sn.svg" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];