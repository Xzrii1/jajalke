export type LoginTheme = {
  key: "siswa" | "petugas" | "admin";
  badge: string;
  subtitle: string;
  accent: string;
  activePill: string;
  submit: string;
  submitShadow: string;
  submitHoverShadow: string;
  glowA: string;
  glowB: string;
  glowC: string;
  logo: string;
};

const base = {
  badge: "text-slate-600",
  subtitle: "text-slate-300",
  accent: "from-indigo-600 to-indigo-600",
  activePill: "bg-indigo-600",
  submit: "bg-indigo-600",
  submitShadow: "shadow-sm",
  submitHoverShadow: "hover:bg-indigo-700",
  glowA: "bg-transparent",
  glowB: "bg-transparent",
  glowC: "bg-transparent",
  logo: "from-slate-200 to-slate-200",
};

export const loginThemes: Record<LoginTheme["key"], LoginTheme> = {
  siswa: {
    key: "siswa",
    ...base,
  },
  petugas: {
    key: "petugas",
    ...base,
  },
  admin: {
    key: "admin",
    ...base,
  },
};
