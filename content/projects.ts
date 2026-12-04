import type { Localized, Project, Screenshot } from "./types";

// shortcut: placeholders até a Etapa 2 substituir pelas capturas reais em public/images/projects/<slug>/
const placeholders = (name: string): Screenshot[] =>
  (
    [
      ["Tela principal", "Main screen"],
      ["Fluxo de uso", "User flow"],
      ["Detalhe da funcionalidade", "Feature detail"],
    ] as const
  ).map(([pt, en]) => ({
    src: null,
    alt: {
      pt: `Captura de tela de ${name}: ${pt.toLowerCase()} (em breve)`,
      en: `${name} screenshot: ${en.toLowerCase()} (coming soon)`,
    },
    caption: { pt, en },
  }));

const t = (pt: string, en: string): Localized => ({ pt, en });

/** Ordem cronológica (mais antigo → mais recente). */
export const projects: Project[] = [
  {
    slug: "controle-estoque-csharp",
    title: t("Sistema de Controle de Estoque", "Inventory Control System"),
    period: t("2024 · ETEC", "2024 · ETEC"),
    context: t(
      "Projeto acadêmico do curso técnico de Desenvolvimento de Sistemas (ETEC).",
      "Academic project from the Systems Development technical course (ETEC).",
    ),
    problem: t(
      "Pequenos comércios controlando produtos, clientes e movimentações de estoque de forma manual, sem alerta de estoque mínimo nem histórico confiável.",
      "Small shops tracking products, customers and stock movements by hand, with no minimum-stock alerts or reliable history.",
    ),
    solution: t(
      "Aplicação desktop em C# com Windows Forms e banco MySQL: login de usuários, cadastro, alteração e exclusão de produtos e clientes, entrada e saída de estoque e consulta de produtos com estoque mínimo, preço de custo e margem de lucro.",
      "Desktop application in C# with Windows Forms and a MySQL database: user login, create/update/delete for products and customers, stock in/out and product lookup with minimum stock, cost price and profit margin.",
    ),
    role: [
      t(
        "Desenvolvimento das telas em Windows Forms e da integração com o MySQL.",
        "Built the Windows Forms screens and the MySQL integration.",
      ),
      t(
        "Modelagem do banco relacional (usuários, produtos, clientes e movimentações).",
        "Designed the relational database (users, products, customers and stock movements).",
      ),
    ],
    stack: ["C#", ".NET Framework", "Windows Forms", "MySQL", "SQL"],
    repo: "https://github.com/Lukitta013/ProjetoCsharp",
    screenshots: placeholders("Sistema de Controle de Estoque"),
  },
  {
    slug: "buffast",
    title: t("Buffast", "Buffast"),
    period: t("12/2024 · TCC ETEC", "12/2024 · ETEC capstone"),
    context: t(
      "Trabalho de Conclusão de Curso do técnico em Desenvolvimento de Sistemas (ETEC).",
      "Capstone project of the Systems Development technical course (ETEC).",
    ),
    problem: t(
      "Em buffets de festa, os convidados dependem do atendimento presencial para fazer pedidos, o que gera espera e falhas de comunicação com a cozinha.",
      "At party buffets, guests rely on in-person service to order, which causes waiting and miscommunication with the kitchen.",
    ),
    solution: t(
      "Sistema de gerenciamento de buffet com pedidos via QR Code nas mesas. Back-end em PHP com Laravel seguindo o padrão MVC, banco relacional e controle do fluxo de status dos pedidos (realizado, em preparo, finalizado).",
      "Buffet management system with QR Code ordering at the tables. PHP back-end with Laravel following MVC, a relational database and order status flow control (placed, preparing, done).",
    ),
    role: [
      t(
        "Desenvolvimento back-end com PHP e Laravel: regras de negócio no padrão MVC.",
        "Back-end development with PHP and Laravel: business rules following MVC.",
      ),
      t(
        "Modelagem do banco de dados relacional.",
        "Relational database modeling.",
      ),
      t(
        "Lógica de controle de status do fluxo de pedidos.",
        "Order flow status control logic.",
      ),
    ],
    stack: ["PHP", "Laravel", "SQL"],
    repo: "https://github.com/Lukitta013/Buffast",
    screenshots: placeholders("Buffast"),
  },
  {
    slug: "comercio-exterior-sp",
    title: t(
      "Plataforma de Análise do Comércio Exterior Paulista",
      "São Paulo Foreign Trade Analysis Platform",
    ),
    period: t(
      "02/2025 – 06/2025 · 1º sem. FATEC",
      "02/2025 – 06/2025 · FATEC 1st sem.",
    ),
    context: t(
      "Projeto Integrador (API) do 1º semestre da FATEC, com cliente interno.",
      "FATEC 1st-semester integrator project (API) with an internal client.",
    ),
    problem: t(
      "Os dados abertos do MDIC sobre exportações e importações dos municípios paulistas são volumosos e difíceis de interpretar sem tratamento.",
      "MDIC open data on exports and imports of São Paulo cities is large and hard to interpret without processing.",
    ),
    solution: t(
      "Plataforma web que coleta, trata e visualiza os dados de comércio exterior por município, com gráficos interativos gerados com Pandas e Plotly e persistência em MySQL.",
      "Web platform that collects, cleans and visualizes foreign trade data by city, with interactive charts built with Pandas and Plotly and MySQL persistence.",
    ),
    role: [
      t(
        "Scrum Master: conduzi dailies, sprint planning, review e retrospective.",
        "Scrum Master: ran dailies, sprint planning, reviews and retrospectives.",
      ),
      t(
        "Desenvolvimento back-end em Python e tratamento dos dados públicos.",
        "Python back-end development and public data processing.",
      ),
    ],
    stack: ["Python", "Pandas", "Plotly", "MySQL", "Scrum"],
    repo: "https://github.com/Lukitta013/DSM---Projeto-de-API-1-Semestre",
    screenshots: placeholders("Análise do Comércio Exterior Paulista"),
  },
  {
    slug: "newelog",
    title: t(
      "Plataforma de Gestão Integrada NeweLog",
      "NeweLog Integrated Management Platform",
    ),
    period: t(
      "07/2025 – 12/2025 · 2º sem. FATEC",
      "07/2025 – 12/2025 · FATEC 2nd sem.",
    ),
    context: t(
      "Projeto Integrador do 2º semestre da FATEC para uma empresa de logística.",
      "FATEC 2nd-semester integrator project for a logistics company.",
    ),
    problem: t(
      "Processos administrativos, comerciais, financeiros e operacionais espalhados entre Microsoft Lists, Google Forms e planilhas, gerando retrabalho e dados inconsistentes.",
      "Administrative, sales, finance and operations processes scattered across Microsoft Lists, Google Forms and spreadsheets, causing rework and inconsistent data.",
    ),
    solution: t(
      "CRM que centraliza os processos de todas as áreas em um único sistema padronizado, com back-end em TypeScript e Node.js e persistência relacional via TypeORM.",
      "CRM that brings every area's processes into a single standardized system, with a TypeScript/Node.js back-end and relational persistence through TypeORM.",
    ),
    role: [
      t(
        "Desenvolvimento back-end em TypeScript com Node.js e TypeORM.",
        "Back-end development in TypeScript with Node.js and TypeORM.",
      ),
      t(
        "Participação nas cerimônias e entregas incrementais com Scrum.",
        "Took part in Scrum ceremonies and incremental deliveries.",
      ),
    ],
    stack: ["TypeScript", "Node.js", "TypeORM", "SQL", "Scrum"],
    repo: "https://github.com/gustasvos/kingfisher-fatec-api",
    screenshots: placeholders("NeweLog"),
  },
  {
    slug: "apontamento-de-horas",
    title: t(
      "Plataforma de Controle de Apontamento de Horas",
      "Time Tracking Platform",
    ),
    period: t(
      "02/2026 – 06/2026 · 3º sem. FATEC",
      "02/2026 – 06/2026 · FATEC 3rd sem.",
    ),
    context: t(
      "Projeto Integrador do 3º semestre da FATEC (Java the Hutt).",
      "FATEC 3rd-semester integrator project (Java the Hutt).",
    ),
    problem: t(
      "Sem um registro central das horas trabalhadas por projeto, a empresa não tinha visibilidade de custos nem base confiável para cobrança.",
      "Without a central record of hours worked per project, the company had no cost visibility or reliable basis for billing.",
    ),
    solution: t(
      "Plataforma que coleta e exibe as horas de cada colaborador por projeto, com visão de todos os projetos e do andamento para o perfil Gestor. Back-end em Java 21 com Spring, integrado a MySQL e MongoDB.",
      "Platform that collects and shows each employee's hours per project, with a portfolio and progress view for the Manager role. Java 21 + Spring back-end integrated with MySQL and MongoDB.",
    ),
    role: [
      t(
        "Desenvolvedor no Development Team (Scrum), no back-end Java com Spring.",
        "Developer on the Scrum Development Team, working on the Java/Spring back-end.",
      ),
      t(
        "Code review dos Pull Requests do time.",
        "Code review of the team's pull requests.",
      ),
      t("QA nos testes de fim de sprint.", "QA in end-of-sprint testing."),
    ],
    stack: ["Java", "Spring", "MySQL", "MongoDB", "Scrum"],
    repo: "https://github.com/Lukitta013/java-the-hutt",
    screenshots: placeholders("Apontamento de Horas"),
  },
  {
    slug: "pulso-urbano",
    title: t("Pulso Urbano", "Pulso Urbano"),
    period: t(
      "08/2026 – 12/2026 · 4º sem. FATEC",
      "08/2026 – 12/2026 · FATEC 4th sem.",
    ),
    context: t(
      "Projeto Integrador do 4º semestre (tema Smart Cities) com a TECSUS, em parceria com a Prefeitura de São José dos Campos.",
      "FATEC 4th-semester integrator project (Smart Cities theme) with TECSUS, in partnership with the São José dos Campos city hall.",
    ),
    problem: t(
      "A cidade depende de poucas estações estaduais de monitoramento, sem histórico próprio e contínuo de clima e poluentes para embasar decisões e informar a população.",
      "The city relies on a few state-run stations, with no continuous, city-owned history of weather and pollutants to support decisions and inform citizens.",
    ),
    solution: t(
      "Rede própria de estações ESP32 (PM2,5, PM10, temperatura, umidade, vento e chuva) com ingestão via MQTT, staging no Valkey e filas RabbitMQ com DLQ. Painéis públicos com IQAr, séries históricas, exportação CSV/JSON e alertas, tudo open source e on-premise.",
      "City-owned network of ESP32 stations (PM2.5, PM10, temperature, humidity, wind and rain) with MQTT ingestion, Valkey staging and RabbitMQ queues with DLQ. Public dashboards with air quality index, history, CSV/JSON export and alerts, all open source and on-premise.",
    ),
    role: [
      t(
        "Product Owner: backlog no Jira, histórias de usuário e alinhamento com o cliente.",
        "Product Owner: Jira backlog, user stories and client alignment.",
      ),
      t(
        "Responsável pelos testes unitários na frente de DevOps do time.",
        "Owned unit testing within the team's DevOps responsibilities.",
      ),
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Node.js",
      "PostgreSQL",
      "Valkey",
      "RabbitMQ",
      "MQTT",
      "GitHub Actions",
      "Scrum",
    ],
    repo: "https://github.com/ELEMENTARES-DSM/API-4SEMESTRE",
    screenshots: placeholders("Pulso Urbano"),
  },
  {
    slug: "ordena-app",
    title: t("Ordena", "Ordena"),
    period: t(
      "09/2026 – 11/2026 · Projeto pessoal",
      "09/2026 – 11/2026 · Personal project",
    ),
    context: t(
      "Projeto pessoal: aplicativo Android de gestão de tarefas.",
      "Personal project: Android task management app.",
    ),
    problem: t(
      "Organizar tarefas de faculdade, trabalho e vida pessoal em um só lugar, priorizando pelo que é urgente e importante, sem depender de conta ou nuvem.",
      "Organizing college, work and personal tasks in one place, prioritized by urgency and importance, without depending on an account or the cloud.",
    ),
    solution: t(
      "App com matriz de Eisenhower, subtarefas, dependências, recorrência, lembretes por prazo e por localização (geofencing), mapa, sincronização com o calendário e painéis de produtividade. Dados salvos localmente no aparelho.",
      "App with an Eisenhower matrix, subtasks, dependencies, recurring tasks, deadline and location reminders (geofencing), a map, calendar sync and productivity dashboards. Data stays on the device.",
    ),
    role: [
      t(
        "Desenvolvimento completo: produto, interface, regras e build Android com Capacitor.",
        "End-to-end development: product, UI, business rules and Android build with Capacitor.",
      ),
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Capacitor",
      "Android",
    ],
    repo: "https://github.com/Lukitta013/ordena-app",
    screenshots: placeholders("Ordena"),
  },
];
