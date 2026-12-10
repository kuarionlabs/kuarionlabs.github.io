import {
  PROJECTS_BASE,
  type ChatMessage,
  type Commitment,
  type Project,
  type ProjectBase,
  type Service,
  type Step,
} from "../data/content";

export type Lang = "pt" | "en";

function buildProjects(subtitles: Record<ProjectBase["id"], string>): readonly Project[] {
  return PROJECTS_BASE.map((p) => ({ ...p, subtitle: subtitles[p.id] }));
}

export interface Copy {
  /** Valor do atributo lang do <html>. */
  htmlLang: string;
  meta: { title: string; description: string };
  skip: string;
  header: { brandLabel: string; navLabel: string; contact: string; switchLabel: string };
  subjects: { problem: string; waitlist: string };
  hero: { title: string; lead: string; cta: string; how: string };
  blueprintLabel: string;
  services: {
    aria: string;
    eyebrow: string;
    strip: readonly string[];
    items: readonly Service[];
  };
  projects: {
    aria: string;
    eyebrow: string;
    titleBold: string;
    titleAccent: string;
    lead: string;
    pauseLabel: string;
    playLabel: string;
    items: readonly Project[];
  };
  demo: {
    aria: string;
    titleBold: string;
    titleAccent: string;
    lead: string;
    typing: string;
    online: string;
    note: string;
    chat: readonly ChatMessage[];
  };
  process: {
    aria: string;
    titleBold: string;
    titleAccent: string;
    subtitle: string;
    steps: readonly Step[];
  };
  commitments: {
    aria: string;
    titleBold: string;
    titleAccent: string;
    subtitle: string;
    items: readonly Commitment[];
  };
  courses: {
    aria: string;
    pill: string;
    titleBold: string;
    titleAccent: string;
    button: string;
  };
  cta: {
    aria: string;
    titleBold: string;
    titleAccent: string;
    button: string;
    note: string;
  };
  footer: {
    description: string;
    navTitle: string;
    home: string;
    projects: string;
    services: string;
    process: string;
    contact: string;
    serviceTitle: string;
    serviceLine1: string;
    serviceLine2: string;
    serviceLine3: string;
    contactTitle: string;
    rights: string;
    madeBefore: string;
    madeAfter: string;
  };
}

const pt: Copy = {
  htmlLang: "pt-BR",
  meta: {
    title: "Kuarion Labs | Software sob medida, Machine Learning e IA",
    description:
      "Desenvolvimento de software sob medida, sistemas, aplicativos, Machine Learning e IA aplicada. Atendimento remoto para Presidente Prudente/SP, Curitiba/PR e qualquer lugar.",
  },
  skip: "Pular para o conteúdo",
  header: {
    brandLabel: "Kuarion Labs, início",
    navLabel: "Navegação principal",
    contact: "Fale conosco",
    switchLabel: "Idioma",
  },
  subjects: {
    problem: "Olá! Quero descrever um problema da minha empresa",
    waitlist: "Olá! Quero entrar na lista de espera dos cursos",
  },
  hero: {
    title: "Conte o problema. Receba a solução.",
    lead: "Software sob medida, sistemas de gestão, aplicativos, dashboards, análise de dados e Machine Learning para eliminar trabalho manual na sua empresa.",
    cta: "Descrever meu problema",
    how: "Ver projetos",
  },
  blueprintLabel: "Símbolo da Kuarion Labs",
  services: {
    aria: "Serviços",
    eyebrow: "Especialidades",
    strip: [
      "software sob medida",
      "sistemas e aplicativos",
      "dashboards",
      "análise de dados",
      "machine learning",
      "IA aplicada",
      "cursos",
    ],
    items: [
      {
        id: "software",
        title: "Software sob medida",
        text: "Sistemas de gestão, agendamentos, áreas do cliente, aplicativos e sites profissionais desenvolvidos sob medida para substituir planilhas e processos manuais.",
      },
      {
        id: "ai",
        title: "Machine Learning, dados e IA",
        text: "Dashboards e análise de dados, assistentes integrados ao WhatsApp, leitura automática de documentos e imagens (visão computacional) e previsão de demanda e faltas.",
      },
      {
        id: "courses",
        title: "Aulas e cursos",
        text: "Capacite sua equipe ou comece em tecnologia aprendendo na prática, com projeto real.",
      },
    ],
  },
  projects: {
    aria: "Projetos entregues",
    eyebrow: "Projetos",
    titleBold: "Projetos",
    titleAccent: "no ar.",
    lead: "Alguns sites públicos que desenvolvemos. Além deles, também construímos sistemas internos, aplicativos, dashboards, análise de dados e soluções de Machine Learning e IA para empresas.",
    pauseLabel: "Pausar movimento",
    playLabel: "Retomar movimento",
    items: buildProjects({
      humani7: "Clínica interdisciplinar de neurodesenvolvimento - Taubaté/SP",
      anajuliavet: "Clínica Veterinária - Presidente Venceslau/SP",
      danielmonteiro: "Portfólio - Presidente Bernardes/SP",
    }),
  },
  demo: {
    aria: "Na prática",
    titleBold: "na",
    titleAccent: "prática",
    lead: "Do problema à solução. Você explica o que trava na sua rotina e a gente desenha e constrói o sistema.",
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
    aria: "Processo",
    titleBold: "como",
    titleAccent: "funciona",
    subtitle: "Da sua ideia ao sistema funcionando no dia a dia.",
    steps: [
      {
        title: "Conversa",
        text: "Você explica o gargalo da operação e definimos exatamente o que precisa ser feito.",
      },
      {
        title: "Desenho",
        text: "Montamos as primeiras telas cedo para você testar e ajustar antes de programar tudo.",
      },
      {
        title: "Entregas",
        text: "Você recebe versões funcionando ao longo do projeto, sem surpresa no final.",
      },
      {
        title: "Lançamento",
        text: "Colocamos no ar e seguimos com você no suporte e nas próximas evoluções.",
      },
    ],
  },
  commitments: {
    aria: "Garantias",
    titleBold: "sem",
    titleAccent: "surpresas",
    subtitle: "Clique em qualquer ponto para ver como trabalhamos.",
    items: [
      {
        title: "Prazo e valor claros desde o início",
        detail: "Você aprova o plano com etapas, datas e valor fechado antes de começarmos o desenvolvimento.",
      },
      {
        title: "Você acompanha cada etapa funcionando",
        detail: "Nada de sumir por meses: você testa o sistema real a cada entrega parcial.",
      },
      {
        title: "O sistema é seu (código e documentação entregues)",
        detail: "Você não fica refém da nossa empresa nem preso a mensalidade de licença para usar o que pagou para construir.",
      },
      {
        title: "Dados protegidos (LGPD)",
        detail: "Controle de acesso, criptografia e boas práticas para manter os dados da sua empresa e dos seus clientes seguros.",
      },
      {
        title: "Suporte depois da entrega",
        detail: "Acompanhamos o sistema depois do lançamento para corrigir imprevistos e ajudar sua equipe no uso diário.",
      },
    ],
  },
  courses: {
    aria: "Cursos",
    pill: "Em breve",
    titleBold: "cursos de",
    titleAccent: "programação e IA",
    button: "Entrar na lista",
  },
  cta: {
    aria: "Contato",
    titleBold: "vamos",
    titleAccent: "construir?",
    button: "Chamar no WhatsApp",
    note: "Conversa inicial gratuita e sem compromisso para entender seu problema e te passar um plano com prazo e valor.",
  },
  footer: {
    description:
      "Desenvolvimento de software sob medida, sistemas completos, aplicativos, Machine Learning e IA aplicada.",
    navTitle: "Navegação",
    home: "Início",
    projects: "Projetos",
    services: "Especialidades",
    process: "Como funciona",
    contact: "Contato",
    serviceTitle: "Atendimento",
    serviceLine1: "100% remoto, para qualquer lugar",
    serviceLine2: "Presidente Prudente/SP e Curitiba/PR",
    serviceLine3: "Segunda a sexta, 9h às 18h",
    contactTitle: "Contato",
    rights: "Kuarion Labs. Todos os direitos reservados.",
    madeBefore: "Desenvolvido com",
    madeAfter: "pela",
  },
};

const en: Copy = {
  htmlLang: "en-US",
  meta: {
    title: "Kuarion Labs | Custom software, Machine Learning and AI",
    description:
      "Custom software, systems, apps, Machine Learning and applied AI. Remote service for clients anywhere, from Brazil.",
  },
  skip: "Skip to content",
  header: {
    brandLabel: "Kuarion Labs, home",
    navLabel: "Main navigation",
    contact: "Contact us",
    switchLabel: "Language",
  },
  subjects: {
    problem: "Hi! I want to describe a problem we need to solve",
    waitlist: "Hi! I want to join the courses waitlist",
  },
  hero: {
    title: "Tell us the problem. Get the solution.",
    lead: "Custom software, management systems, apps, dashboards, data analytics and Machine Learning built to eliminate manual work in your business.",
    cta: "Describe my problem",
    how: "See our work",
  },
  blueprintLabel: "Kuarion Labs symbol",
  services: {
    aria: "Services",
    eyebrow: "Specialties",
    strip: [
      "custom software",
      "systems & apps",
      "dashboards",
      "data analytics",
      "machine learning",
      "applied AI",
      "courses",
    ],
    items: [
      {
        id: "software",
        title: "Custom software",
        text: "Management systems, scheduling, client portals, mobile apps and professional websites built to replace spreadsheets and manual processes.",
      },
      {
        id: "ai",
        title: "Machine Learning, data & AI",
        text: "Dashboards and data analytics, WhatsApp assistants, automated document and image reading (computer vision) and demand and no-show forecasting.",
      },
      {
        id: "courses",
        title: "Classes and courses",
        text: "Train your team or start in tech by building a real project from scratch.",
      },
    ],
  },
  projects: {
    aria: "Delivered projects",
    eyebrow: "Projects",
    titleBold: "Live",
    titleAccent: "work.",
    lead: "A few public sites we built. Beyond websites, we also develop internal systems, apps, dashboards, data analytics and Machine Learning & AI solutions for businesses.",
    pauseLabel: "Pause motion",
    playLabel: "Resume motion",
    items: buildProjects({
      humani7: "Interdisciplinary neurodevelopment clinic - Taubaté/SP",
      anajuliavet: "Veterinary Clinic - Presidente Venceslau/SP",
      danielmonteiro: "Portfolio - Presidente Bernardes/SP",
    }),
  },
  demo: {
    aria: "In practice",
    titleBold: "in",
    titleAccent: "practice",
    lead: "From problem to solution. You explain what slows your team down and we design and build the system.",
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
    aria: "Process",
    titleBold: "how it",
    titleAccent: "works",
    subtitle: "From your idea to a live system running every day.",
    steps: [
      {
        title: "Conversation",
        text: "You explain the bottleneck and we define exactly what needs to be built.",
      },
      {
        title: "Design",
        text: "We put the first screens in your hands early so you can test and adjust before full build.",
      },
      {
        title: "Deliveries",
        text: "You get working builds along the way, with no last-minute surprises.",
      },
      {
        title: "Launch",
        text: "We ship it live and stay with you for support and next iterations.",
      },
    ],
  },
  commitments: {
    aria: "Guarantees",
    titleBold: "no",
    titleAccent: "surprises",
    subtitle: "Click any point to see how we work.",
    items: [
      {
        title: "Clear deadline and price from the start",
        detail: "You approve the full plan with stages, dates and fixed pricing before we start coding.",
      },
      {
        title: "You follow every working stage",
        detail: "No disappearing for months: you test the real working system at each milestone.",
      },
      {
        title: "You own the system (code and docs delivered)",
        detail: "No vendor lock-in and no recurring license fees to use what you paid to build.",
      },
      {
        title: "Data protection (LGPD)",
        detail: "Access controls, encryption and sound security practices to protect your business and client data.",
      },
      {
        title: "Support after delivery",
        detail: "We stay around after launch to handle edge cases and help your team adopt the system.",
      },
    ],
  },
  courses: {
    aria: "Courses",
    pill: "Coming soon",
    titleBold: "courses on",
    titleAccent: "coding and AI",
    button: "Join the waitlist",
  },
  cta: {
    aria: "Contact",
    titleBold: "let's",
    titleAccent: "build?",
    button: "Chat on WhatsApp",
    note: "Free initial chat with no strings attached to understand your problem and send a clear plan with timeline and pricing.",
  },
  footer: {
    description:
      "Custom software, complete systems, mobile apps, Machine Learning and applied AI.",
    navTitle: "Navigation",
    home: "Home",
    projects: "Projects",
    services: "Specialties",
    process: "How it works",
    contact: "Contact",
    serviceTitle: "Availability",
    serviceLine1: "100% remote, worldwide",
    serviceLine2: "Based in Brazil (PR / SP)",
    serviceLine3: "Monday to Friday, 9am to 6pm BRT",
    contactTitle: "Contact",
    rights: "Kuarion Labs. All rights reserved.",
    madeBefore: "Built with",
    madeAfter: "by",
  },
};

export const COPY: Record<Lang, Copy> = { pt, en };
