export const CONTACT = {
  email: "contato@kuarionlabs.com",
  instagram: "https://www.instagram.com/kuarionlabs/",
} as const;

export function mailto(subject: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
}

export type ServiceIcon = "software" | "ai" | "courses";

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface ChatMessage {
  from: "client" | "company";
  time: string;
  text: string;
}
