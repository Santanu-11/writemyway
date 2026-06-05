export type ProfileType = "academic" | "professional" | "casual";

export interface Profile {
  id: ProfileType;
  label: string;
  color: string;    // replaces emoji
  placeholder: string;
  sample: string;
}

export const DEFAULT_PROFILES: Profile[] = [
  {
    id: "academic",
    label: "Academic",
    color: "bg-blue-500",
    placeholder:
      "Paste a paragraph from your assignments, essays or exam answers...",
    sample: "",
  },
  {
    id: "professional",
    label: "Professional",
    color: "bg-violet-500",
    placeholder:
      "Paste a work email, LinkedIn post or professional message you wrote...",
    sample: "",
  },
  {
    id: "casual",
    label: "Casual",
    color: "bg-orange-500",
    placeholder:
      "Paste a WhatsApp message, blog post or anything you write casually...",
    sample: "",
  },
];

export function loadProfiles(): Profile[] {
  if (typeof window === "undefined") return DEFAULT_PROFILES;
  try {
    const saved = localStorage.getItem("writeMyWay_profiles");
    if (!saved) return DEFAULT_PROFILES;
    const parsed: Profile[] = JSON.parse(saved);
    return DEFAULT_PROFILES.map((def) => ({
      ...def,
      sample: parsed.find((p) => p.id === def.id)?.sample ?? "",
    }));
  } catch {
    return DEFAULT_PROFILES;
  }
}

export function saveProfiles(profiles: Profile[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("writeMyWay_profiles", JSON.stringify(profiles));
}