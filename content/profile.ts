import type { Localized, SkillGroup } from "./types";

const t = (pt: string, en: string): Localized => ({ pt, en });

// Defina NEXT_PUBLIC_SITE_URL no painel da Cloudflare Pages quando tiver domínio próprio.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portifolioprofissional.pages.dev"
).replace(/\/$/, "");

export const profile = {
  name: "Lucas Inácio de Carvalho",
  shortName: "Lucas Inácio",
  headline: t(
    "Estudante de Desenvolvimento de Software Multiplataforma",
    "Multiplatform Software Development Student",
  ),
  objective: t(
    "Estágio na área de Desenvolvimento de Software",
    "Software Development internship",
  ),
  location: t("São José dos Campos, SP", "São José dos Campos, SP, Brazil"),
  email: "lucasinacio8000@gmail.com",
  linkedin: "https://linkedin.com/in/luucasinacioo",
  github: "https://github.com/Lukitta013",
  cv: t(
    "/docs/Curriculo_Lucas_Inacio_PT.pdf",
    "/docs/Resume_Lucas_Inacio_EN.pdf",
  ),
  photo: "/images/profile/perfil.webp",
  photoAlt: t(
    "Foto de perfil de Lucas Inácio de Carvalho",
    "Profile photo of Lucas Inácio de Carvalho",
  ),
  summary: t(
    "Estudante do 4º semestre na FATEC, com experiência em back-end Java, TypeScript e Python em projetos reais com Scrum. Em busca de estágio em Desenvolvimento de Software.",
    "4th-semester student at FATEC with back-end experience in Java, TypeScript and Python on real Scrum projects. Looking for a Software Development internship.",
  ),
  about: [
    t(
      "Sou o Lucas, tenho 21 anos e curso Desenvolvimento de Software Multiplataforma na FATEC São José dos Campos. Comecei na ETEC, no técnico em Desenvolvimento de Sistemas, e desde então venho construindo projetos com clientes reais a cada semestre.",
      "I'm Lucas, 21, studying Multiplatform Software Development at FATEC São José dos Campos. I started at ETEC with a Systems Development technical course and have been building projects for real clients every semester since.",
    ),
    t(
      "Meu foco é back-end (Java com Spring, Node.js com TypeScript e Python), com interesse em dados, inteligência artificial e automações. Gosto de entender o problema do cliente antes do código e de trabalhar em time, com revisão de código e qualidade como parte do processo.",
      "My focus is back-end (Java with Spring, Node.js with TypeScript, and Python), with an interest in data, artificial intelligence and automation. I like understanding the client's problem before the code and working as a team, with code review and quality as part of the process.",
    ),
  ],
};

export const education = [
  {
    school: "FATEC São José dos Campos – Professor Jessen Vidal",
    course: t(
      "Desenvolvimento de Software Multiplataforma",
      "Multiplatform Software Development (Associate degree)",
    ),
    period: t("2025 – jun/2028 (previsto)", "2025 – Jun 2028 (expected)"),
  },
  {
    school: "ETEC São José dos Campos – Professora Ilza Nascimento Pintus",
    course: t(
      "Técnico em Desenvolvimento de Sistemas",
      "Systems Development (Technical course)",
    ),
    period: t("2023 – 2024 (concluído)", "2023 – 2024 (completed)"),
  },
];

export const scrumRoles = [
  {
    role: t("Desenvolvedor", "Developer"),
    where: t(
      "NeweLog e Apontamento de Horas",
      "NeweLog and Time Tracking Platform",
    ),
  },
  {
    role: t("Scrum Master", "Scrum Master"),
    where: t(
      "Análise do Comércio Exterior Paulista",
      "São Paulo Foreign Trade Analysis",
    ),
  },
  {
    role: t("Product Owner", "Product Owner"),
    where: t("Pulso Urbano", "Pulso Urbano"),
  },
  {
    role: t("Code Review e QA", "Code Review & QA"),
    where: t("Apontamento de Horas", "Time Tracking Platform"),
  },
];

export const activities = [
  {
    title: t(
      "Comitê de IA – Diocese de São José dos Campos",
      "AI Committee – Diocese of São José dos Campos",
    ),
    period: t("08/2025 – presente", "08/2025 – present"),
    description: t(
      "Atuação no desenvolvimento e na avaliação de aplicações com inteligência artificial, com foco em soluções institucionais e no uso responsável da tecnologia.",
      "Developing and evaluating artificial intelligence applications, focused on institutional solutions and the responsible use of technology.",
    ),
  },
  {
    title: t(
      "SENAI São José dos Campos – Desenvolvimento Back-end com Java",
      "SENAI São José dos Campos – Back-end Development with Java",
    ),
    period: t("02/2024 – 07/2024", "02/2024 – 07/2024"),
    description: t(
      "Curso de Desenvolvimento Back-end com Java.",
      "Back-end Development with Java course.",
    ),
  },
];

export const languages = [
  { name: t("Português", "Portuguese"), level: t("Nativo", "Native") },
  { name: t("Inglês", "English"), level: t("Intermediário", "Intermediate") },
];

/** Agrupadas por categoria, sem porcentagens. Itens com o mesmo nome da stack dos projetos são vinculados automaticamente. */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: t("Linguagens", "Languages"),
    items: [
      "Java",
      "TypeScript",
      "JavaScript",
      "C#",
      "Python",
      "C",
      "SQL",
      t("PHP (básico)", "PHP (basic)"),
    ],
  },
  {
    id: "backend",
    title: t("Back-end", "Back-end"),
    items: ["Spring", "Node.js", "TypeORM", "Laravel"],
  },
  {
    id: "frontend",
    title: t("Front-end", "Front-end"),
    items: ["React", "Vite", "Next.js", "Tailwind CSS"],
  },
  {
    id: "data",
    title: t("Dados", "Data"),
    items: ["Pandas", "Plotly"],
  },
  {
    id: "databases",
    title: t("Bancos de Dados", "Databases"),
    items: ["MySQL", "PostgreSQL", "MongoDB", "Cassandra", "Redis", "Valkey"],
  },
  {
    id: "cloud",
    title: t("Cloud e DevOps", "Cloud & DevOps"),
    items: ["AWS (EC2)", "GitHub Actions"],
  },
  {
    id: "ai",
    title: t("IA e Automação", "AI & Automation"),
    items: [
      t("Aplicações com IA", "AI applications"),
      t("Automações", "Automation"),
    ],
  },
  {
    id: "api-testing",
    title: t("Testes de API", "API Testing"),
    items: ["Postman", "Insomnia", "Bruno", "REST Client"],
  },
  {
    id: "tools",
    title: t("Ferramentas e Métodos", "Tools & Methods"),
    items: ["Git", "GitHub", "Scrum", "Code Review", "QA"],
  },
];
