import type { ChatMessage, Service, Step } from "../data/content";

export type Lang = "pt" | "en";

export interface Copy {
  /** Valor do atributo lang do <html>. */
  htmlLang: string;
  meta: { title: string; description: string };
  skip: string;
  header: { brandLabel: string; contact: string; switchLabel: string };
  subjects: { problem: string; waitlist: string };
  hero: { title: string; lead: string; cta: string; how: string };
  blueprintLabel: string;
  marquee: readonly string[];
  services: { aria: string; eyebrow: string; title: string; items: readonly Service[] };
  demo: {
    aria: string;
    eyebrow: string;
    title: string;
    lead: string;
    typing: string;
    online: string;
    note: string;
    chat: readonly ChatMessage[];
  };
  process: { aria: string; eyebrow: string; title: string; steps: readonly Step[] };
  commitments: { aria: string; eyebrow: string; title: string; items: readonly string[] };
  courses: { aria: string; pill: string; title: string; button: string };
  cta: { aria: string; title: string; button: string; note: string };
  footer: string;
}

const pt: Copy = {
  htmlLang: "pt-BR",
  meta: {
    title: "Kuarion Labs | Desenvolvimento de software e sistemas sob medida",
    description:
      "Desenvolvimento de software e sistemas sob medida: sites, aplicativos e IA aplicada. Atendimento remoto para Presidente Prudente, Curitiba e qualquer lugar.",
  },
  skip: "Pular para o conteúdo",
  header: {
    brandLabel: "Kuarion Labs, início",
    contact: "Fale conosco",
    switchLabel: "Idioma",
  },
  subjects: {
    problem: "Quero descrever meu problema",
    waitlist: "Lista de espera dos cursos",
  },
  hero: {
    title: "Conte o problema. Receba a solução.",
    lead: "Sites, sistemas e aplicativos completos, e IA que tira trabalho manual da sua operação. Você entende, usa e fica com tudo.",
    cta: "Descrever meu problema",
    how: "Ver como funciona",
  },
  blueprintLabel: "Símbolo da Kuarion Labs",
  marquee: ["Software", "Inteligência artificial", "Cursos"],
  services: {
    aria: "Serviços",
    eyebrow: "Desenvolvimento de software e sistemas",
    title: "Feito do jeito que o seu negócio precisa.",
    items: [
      {
        id: "software",
        icon: "software",
        title: "Software sob medida",
        text: "Sites, sistemas, aplicativos e plataformas completos, do zero ao ar. Chega de adaptar seu negócio a sistemas prontos.",
      },
      {
        id: "ai",
        icon: "ai",
        title: "IA aplicada",
        text: "Uma tarefa chata do seu time, resolvida de verdade. Começamos com um teste pequeno e você vê o resultado.",
      },
      {
        id: "courses",
        icon: "courses",
        title: "Aulas e cursos",
        text: "Capacite seu time ou comece em tecnologia. Aprender fazendo, com projeto real.",
      },
    ],
  },
  demo: {
    aria: "Na prática",
    eyebrow: "Na prática",
    title: "Do problema à solução.",
    lead: "Você explica o que precisa. A gente cuida do resto.",
    typing: "digitando…",
    online: "online",
    note: "Exemplo ilustrativo de conversa",
    chat: [
      {
        from: "client",
        time: "09:41",
        text: "Oi, bom dia! Tenho uma rede de clínicas e hoje a agenda é toda em planilha. Vocês fazem um sistema completo pra gente?",
      },
      {
        from: "company",
        time: "09:42",
        text: "Bom dia! Fazemos sim. Me conta: quantas unidades vocês têm e o que mais trava no dia a dia?",
      },
      {
        from: "client",
        time: "09:44",
        text: "São 3 unidades. O pior é o agendamento e lembrar os pacientes das consultas.",
      },
      {
        from: "company",
        time: "09:45",
        text: "Dá para resolver isso tudo num sistema só: agenda online, lembrete automático por WhatsApp e um painel para vocês acompanharem as unidades.",
      },
      { from: "company", time: "09:45", text: "Te envio o plano com as etapas e o valor." },
      { from: "client", time: "09:47", text: "Fechado, pode mandar!" },
    ],
  },
  process: {
    aria: "Como funciona",
    eyebrow: "Como funciona",
    title: "Da sua ideia ao sistema no ar.",
    steps: [
      { title: "Conversa", text: "Você conta o desafio e a gente desenha a solução." },
      { title: "Desenho", text: "Sua ideia ganha forma logo no começo." },
      { title: "Entregas", text: "Novidades a cada etapa, no seu ritmo." },
      { title: "Lançamento", text: "Seguimos com você depois de entrar no ar." },
    ],
  },
  commitments: {
    aria: "Por que a Kuarion",
    eyebrow: "Por que a Kuarion",
    title: "Tranquilidade do começo ao fim.",
    items: [
      "Prazo e valor claros desde o início",
      "Você acompanha cada etapa",
      "Código e documentação entregues a você",
      "Dados protegidos (LGPD)",
      "Suporte depois da entrega",
    ],
  },
  courses: {
    aria: "Cursos",
    pill: "Em breve",
    title: "Cursos de programação e IA.",
    button: "Entrar na lista",
  },
  cta: {
    aria: "Contato",
    title: "O que você quer colocar no ar?",
    button: "Descrever meu problema",
    note: "Respondemos com um plano para resolver.",
  },
  footer: "Atendimento remoto para qualquer lugar, inclusive Presidente Prudente e Curitiba",
};

const en: Copy = {
  htmlLang: "en-US",
  meta: {
    title: "Kuarion Labs | Custom software and systems development",
    description:
      "Custom software and systems development: websites, apps and applied AI. Remote service for clients anywhere, from Brazil.",
  },
  skip: "Skip to content",
  header: {
    brandLabel: "Kuarion Labs, home",
    contact: "Contact us",
    switchLabel: "Language",
  },
  subjects: {
    problem: "I want to describe my problem",
    waitlist: "Courses waitlist",
  },
  hero: {
    title: "Tell us the problem. Get the solution.",
    lead: "Complete websites, systems and apps, plus AI that takes manual work off your operation. You understand it, use it and keep everything.",
    cta: "Describe my problem",
    how: "See how it works",
  },
  blueprintLabel: "Kuarion Labs symbol",
  marquee: ["Software", "Artificial intelligence", "Courses"],
  services: {
    aria: "Services",
    eyebrow: "Software and systems development",
    title: "Built the way your business needs it.",
    items: [
      {
        id: "software",
        icon: "software",
        title: "Custom software",
        text: "Complete websites, systems, apps and platforms, from scratch to launch. No more bending your business around off-the-shelf tools.",
      },
      {
        id: "ai",
        icon: "ai",
        title: "Applied AI",
        text: "One tedious task your team does, actually solved. We start with a small test and you see the result.",
      },
      {
        id: "courses",
        icon: "courses",
        title: "Classes and courses",
        text: "Train your team or start in tech. Learn by doing, with a real project.",
      },
    ],
  },
  demo: {
    aria: "In practice",
    eyebrow: "In practice",
    title: "From problem to solution.",
    lead: "You explain what you need. We take care of the rest.",
    typing: "typing…",
    online: "online",
    note: "Illustrative conversation example",
    chat: [
      {
        from: "client",
        time: "9:41 AM",
        text: "Hi, good morning! I run a chain of clinics and our scheduling is all in spreadsheets. Do you build complete systems?",
      },
      {
        from: "company",
        time: "9:42 AM",
        text: "Good morning! We do. Tell me: how many locations do you have, and what slows you down the most day to day?",
      },
      {
        from: "client",
        time: "9:44 AM",
        text: "3 locations. The worst part is scheduling and reminding patients about appointments.",
      },
      {
        from: "company",
        time: "9:45 AM",
        text: "We can solve all of that in one system: online scheduling, automatic WhatsApp reminders and a dashboard so you can keep track of every location.",
      },
      {
        from: "company",
        time: "9:45 AM",
        text: "I'll send you the plan with the steps and the price.",
      },
      { from: "client", time: "9:47 AM", text: "Deal, send it over!" },
    ],
  },
  process: {
    aria: "How it works",
    eyebrow: "How it works",
    title: "From your idea to a live system.",
    steps: [
      { title: "Conversation", text: "You tell us the challenge and we design the solution." },
      { title: "Design", text: "Your idea takes shape right from the start." },
      { title: "Deliveries", text: "Progress at every stage, at your pace." },
      { title: "Launch", text: "We stay with you after you go live." },
    ],
  },
  commitments: {
    aria: "Why Kuarion",
    eyebrow: "Why Kuarion",
    title: "Peace of mind from start to finish.",
    items: [
      "Clear deadline and price from the start",
      "You follow every stage",
      "Code and documentation delivered to you",
      "Data protection (LGPD)",
      "Support after delivery",
    ],
  },
  courses: {
    aria: "Courses",
    pill: "Coming soon",
    title: "Programming and AI courses.",
    button: "Join the waitlist",
  },
  cta: {
    aria: "Contact",
    title: "What do you want to put online?",
    button: "Describe my problem",
    note: "We reply with a plan to solve it.",
  },
  footer: "Remote service anywhere in the world, based in Brazil",
};

export const COPY: Record<Lang, Copy> = { pt, en };
