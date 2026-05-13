/** Primary routes — keep in sync with `App.tsx` routes */
export const PRIMARY_NAV = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/international-nurses", label: "International nurses" },
  { to: "/hospital-portal", label: "Hospital portal" },
  { to: "/compliance", label: "Compliance" },
  { to: "/languages", label: "Languages" },
  { to: "/mobile-app", label: "Mobile app" },
  { to: "/testimonials", label: "Testimonials" },
] as const;

export type PrimaryNavItem = (typeof PRIMARY_NAV)[number];
