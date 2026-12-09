export const CONTACT = {
  email: "contato@kuarionlabs.com",
  whatsapp: "5541987171264",
  whatsappDisplay: "(41) 98717-1264",
  instagram: "https://www.instagram.com/kuarionlabs/",
  linkedin: "https://www.linkedin.com/company/kuarionlabs/",
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export interface Service {
  id: string;
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Commitment {
  title: string;
  detail: string;
}

export interface ChatMessage {
  from: "client" | "company";
  time: string;
  text: string;
}

export interface ProjectBase {
  id: "humani7" | "anajuliavet" | "danielmonteiro";
  title: string;
  domain: string;
  url: string;
  image: string;
}

export interface Project extends ProjectBase {
  subtitle: string;
}

/** Metadados estruturais centralizados dos projetos (independentes do idioma). */
export const PROJECTS_BASE: readonly ProjectBase[] = [
  {
    id: "humani7",
    title: "Instituto Humani7",
    domain: "humani7.pages.dev",
    url: "https://humani7.pages.dev/",
    image: "/projetos/humani7.webp",
  },
  {
    id: "anajuliavet",
    title: "AJ Clínica Veterinária",
    domain: "anajuliavet.pages.dev",
    url: "https://anajuliavet.pages.dev/",
    image: "/projetos/anajuliavet.webp",
  },
  {
    id: "danielmonteiro",
    title: "Daniel N. Monteiro",
    domain: "danielmonteiro.dev.br",
    url: "https://danielmonteiro.dev.br/",
    image: "/projetos/danielmonteiro.webp",
  },
] as const;
