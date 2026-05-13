export type LangCode = "en" | "tl" | "sw";

export const LANG_LABELS: Record<LangCode, string> = {
  en: "English",
  tl: "Tagalog",
  sw: "Kiswahili",
};

type Copy = {
  heroSub: string;
  langAnnouncement: (label: string) => string;
};

export const STRINGS: Record<LangCode, Copy> = {
  en: {
    heroSub:
      "Enterprise international nurse staffing for U.S. hospitals—credentialing, immigration coordination, and deployment with compliance-first operations.",
    langAnnouncement: (label) => `Interface language preference set to ${label}. Main content remains English for regulatory clarity.`,
  },
  tl: {
    heroSub:
      "Enterprise na international nurse staffing para sa mga ospital sa U.S.—credentialing, immigration coordination, at deployment na compliance-first.",
    langAnnouncement: (label) => `Itinakda ang wika sa ${label}. Ang pangunahing nilalaman ay nananatiling English para sa regulatory clarity.`,
  },
  sw: {
    heroSub:
      "Huduma ya uajiri wa wauguzi wa kimataifa kwa hospitali za Marekani—uthibitisho wa sifa, uratibu wa uhamiaji, na utekelezaji kwa kuzingatia sheria kwanza.",
    langAnnouncement: (label) => `Lugha imewekwa kwenye ${label}. Maudhui makuu yabakia kwa Kiingereza kwa uwazi wa kanuni.`,
  },
};
