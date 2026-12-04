import type { Locale } from "./types";

const pt = {
  meta: {
    title: "Lucas Inácio de Carvalho | Desenvolvedor de Software",
    description:
      "Portfólio de Lucas Inácio de Carvalho, estudante de Desenvolvimento de Software Multiplataforma na FATEC São José dos Campos, em busca de estágio em Desenvolvimento de Software.",
  },
  skipToContent: "Pular para o conteúdo",
  nav: {
    about: "Sobre",
    projects: "Projetos",
    skills: "Habilidades",
    contact: "Contato",
    menu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  theme: { toggle: "Alternar tema claro/escuro" },
  language: { label: "Idioma", switchTo: "Ver em inglês", short: "EN" },
  hero: {
    greeting: "Olá, eu sou",
    available: "Disponível para estágio",
    viewProjects: "Ver projetos",
    downloadCv: "Baixar CV (PDF)",
    viewCv: "Abrir CV em nova aba",
  },
  about: {
    eyebrow: "01 · Sobre",
    title: "Sobre, formação e atuação ágil",
    education: "Formação",
    agile: "Papéis em times Scrum",
    activities: "Atividades complementares e certificações",
    languages: "Idiomas",
  },
  projects: {
    eyebrow: "02 · Projetos",
    title: "Linha do tempo de projetos",
    subtitle:
      "Estudos de caso em ordem cronológica, da ETEC à FATEC, mostrando a evolução técnica a cada semestre.",
    context: "Contexto e problema",
    solution: "Solução e arquitetura",
    role: "Meu papel",
    stack: "Stack",
    repo: "Ver repositório no GitHub",
    screenshots: "Capturas de tela",
    placeholder: "Captura em breve",
    prev: "Captura anterior",
    next: "Próxima captura",
    goTo: "Ir para a captura",
    enlarge: "Ampliar captura",
    close: "Fechar",
  },
  skills: {
    eyebrow: "03 · Habilidades",
    title: "Stack técnica",
    subtitle:
      "Agrupada por categoria. Os itens em destaque foram usados nos projetos acima.",
    usedIn: "Usado em",
  },
  contact: {
    eyebrow: "04 · Contato",
    title: "Vamos conversar",
    subtitle:
      "Procuro uma oportunidade de estágio em Desenvolvimento de Software.",
    copyEmail: "Copiar e-mail",
    copied: "E-mail copiado!",
    copyFailed: "Não foi possível copiar. Use o link de e-mail.",
    form: {
      name: "Nome",
      email: "Seu e-mail",
      message: "Mensagem",
      send: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada! Obrigado pelo contato.",
      error:
        "Não foi possível enviar agora. Tente novamente ou copie o e-mail.",
      rateLimited: "Muitas tentativas. Aguarde alguns minutos.",
      invalid: "Revise os campos destacados.",
    },
    validation: {
      name: "Informe seu nome (2 a 80 caracteres).",
      email: "Informe um e-mail válido.",
      message: "Escreva uma mensagem entre 10 e 2000 caracteres.",
    },
  },
  footer: {
    built:
      "Feito com Next.js, Tailwind CSS e shadcn/ui. Hospedado na Cloudflare Pages.",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "Lucas Inácio de Carvalho | Software Developer",
    description:
      "Portfolio of Lucas Inácio de Carvalho, Multiplatform Software Development student at FATEC São José dos Campos, looking for a Software Development internship.",
  },
  skipToContent: "Skip to content",
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    menu: "Open menu",
    closeMenu: "Close menu",
  },
  theme: { toggle: "Toggle light/dark theme" },
  language: { label: "Language", switchTo: "Ver em português", short: "PT" },
  hero: {
    greeting: "Hi, I'm",
    available: "Open to internships",
    viewProjects: "View projects",
    downloadCv: "Download CV (PDF)",
    viewCv: "Open CV in a new tab",
  },
  about: {
    eyebrow: "01 · About",
    title: "About, education and agile work",
    education: "Education",
    agile: "Roles in Scrum teams",
    activities: "Extracurricular activities and certifications",
    languages: "Languages",
  },
  projects: {
    eyebrow: "02 · Projects",
    title: "Project timeline",
    subtitle:
      "Case studies in chronological order, from ETEC to FATEC, showing technical growth every semester.",
    context: "Context and problem",
    solution: "Solution and architecture",
    role: "My role",
    stack: "Stack",
    repo: "View repository on GitHub",
    screenshots: "Screenshots",
    placeholder: "Screenshot coming soon",
    prev: "Previous screenshot",
    next: "Next screenshot",
    goTo: "Go to screenshot",
    enlarge: "Enlarge screenshot",
    close: "Close",
  },
  skills: {
    eyebrow: "03 · Skills",
    title: "Tech stack",
    subtitle:
      "Grouped by category. Highlighted items were used in the projects above.",
    usedIn: "Used in",
  },
  contact: {
    eyebrow: "04 · Contact",
    title: "Let's talk",
    subtitle: "I'm looking for a Software Development internship.",
    copyEmail: "Copy e-mail",
    copied: "E-mail copied!",
    copyFailed: "Couldn't copy. Use the e-mail link instead.",
    form: {
      name: "Name",
      email: "Your e-mail",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent! Thanks for reaching out.",
      error: "Couldn't send right now. Try again or copy the e-mail.",
      rateLimited: "Too many attempts. Please wait a few minutes.",
      invalid: "Please review the highlighted fields.",
    },
    validation: {
      name: "Enter your name (2 to 80 characters).",
      email: "Enter a valid e-mail.",
      message: "Write a message between 10 and 2000 characters.",
    },
  },
  footer: {
    built:
      "Built with Next.js, Tailwind CSS and shadcn/ui. Hosted on Cloudflare Pages.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
