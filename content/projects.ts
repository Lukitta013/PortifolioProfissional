import type { Localized, Project, Screenshot } from "./types";

/** Capturas em public/images/projects/<slug>/. Cada item: [arquivo, legenda PT, legenda EN]. */
const shots = (
  slug: string,
  name: string,
  list: [file: string, pt: string, en: string][],
): Screenshot[] =>
  list.map(([file, pt, en]) => ({
    src: `/images/projects/${slug}/${file}`,
    alt: { pt: `${name}: ${pt}`, en: `${name}: ${en}` },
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
    screenshots: shots(
      "controle-estoque-csharp",
      "Sistema de Controle de Estoque",
      [
        [
          "01-telas-e-fluxo.webp",
          "Mapa das 15 telas em Windows Forms e o fluxo a partir do login (diagrama gerado do código-fonte)",
          "Map of the 15 Windows Forms screens and the flow from login (diagram generated from the source code)",
        ],
        [
          "02-modelo-de-dados.webp",
          "Modelo de dados MySQL com produtos, clientes e movimentações de entrada e saída",
          "MySQL data model with products, customers and stock in/out movements",
        ],
      ],
    ),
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
      "Sistema de gerenciamento de buffet com pedidos via QR Code nas mesas. Back-end em PHP com arquitetura MVC própria (roteador, controllers, models e views), banco MySQL, QR Code por mesa e criptografia AES dos dados pessoais, além do controle de status dos pedidos.",
      "Buffet management system with QR Code ordering at the tables. PHP back-end with a custom MVC architecture (router, controllers, models and views), a MySQL database, per-table QR Codes and AES encryption of personal data, plus order status control.",
    ),
    role: [
      t(
        "Desenvolvimento back-end em PHP: regras de negócio no padrão MVC.",
        "PHP back-end development: business rules following MVC.",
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
    stack: ["PHP", "MySQL", "SQL", "Composer"],
    repo: "https://github.com/Lukitta013/Buffast",
    screenshots: shots("buffast", "Buffast", [
      [
        "01-landing.webp",
        "Página inicial para os buffets",
        "Landing page for buffets",
      ],
      [
        "02-pedidos.webp",
        "Painel de pedidos por mesa, com status pendente/entregue",
        "Order dashboard per table, with pending/delivered status",
      ],
      [
        "03-produtos.webp",
        "Cadastro de produtos com limite por pedido",
        "Product catalog with per-order limits",
      ],
      [
        "04-mesas-qrcode.webp",
        "Mesas com QR Code gerado para download",
        "Tables with downloadable QR Codes",
      ],
      [
        "05-cardapio-mesa-mobile.webp",
        "Cardápio que o convidado abre pelo QR Code no celular",
        "Menu guests open on their phone via QR Code",
      ],
    ]),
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
      "Plataforma web KayTrack em Flask que trata os dados do MDIC (2013–2023) com Pandas e exibe gráficos interativos com Plotly e rankings por município, com persistência em MySQL.",
      "KayTrack, a Flask web platform that processes MDIC data (2013–2023) with Pandas and shows interactive Plotly charts and per-city rankings, backed by MySQL.",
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
    stack: ["Python", "Flask", "Pandas", "Plotly", "MySQL", "Scrum"],
    repo: "https://github.com/Lukitta013/DSM---Projeto-de-API-1-Semestre",
    screenshots: shots("comercio-exterior-sp", "KayTrack", [
      [
        "01-inicio.webp",
        "Página inicial da plataforma KayTrack",
        "KayTrack platform home page",
      ],
      [
        "02-graficos-produtos.webp",
        "Evolução do valor FOB dos 5 principais produtos exportados (Plotly)",
        "FOB value trend of the top 5 exported products (Plotly)",
      ],
      [
        "03-graficos-pandemia-municipios.webp",
        "Impacto da pandemia e comparativo de valor FOB e peso por município",
        "Pandemic impact and FOB value vs. weight by city",
      ],
      [
        "04-ranking-municipio.webp",
        "Rankings de São José dos Campos com dados reais do MDIC",
        "São José dos Campos rankings with real MDIC data",
      ],
    ]),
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
      "CRM com perfis de acesso (admin, comercial e operacional): funil de vendas, carteira de clientes, cotações de frete, agenda de eventos e checklists da frota. API em Node.js com Express e TypeORM sobre MySQL, autenticação JWT e front-end em React.",
      "CRM with access profiles (admin, sales and operations): sales funnel, customer portfolio, freight quotes, event calendar and fleet checklists. Node.js API with Express and TypeORM on MySQL, JWT authentication and a React front-end.",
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
    stack: [
      "TypeScript",
      "Node.js",
      "Express",
      "TypeORM",
      "MySQL",
      "React",
      "Scrum",
    ],
    repo: "https://github.com/fatec-api/kingfisher-fatec-api",
    screenshots: shots("newelog", "NeweLog", [
      [
        "01-login.webp",
        "Login por CPF com perfis de acesso",
        "CPF login with access profiles",
      ],
      [
        "02-funil-de-vendas.webp",
        "Funil de vendas com os clientes por etapa",
        "Sales funnel with customers by stage",
      ],
      [
        "03-carteira-de-clientes.webp",
        "Carteira de clientes do comercial",
        "Sales team customer portfolio",
      ],
      [
        "04-calculo-de-cotacao.webp",
        "Cálculo de cotação de frete com a fórmula do cliente",
        "Freight quote calculator with the client's formula",
      ],
    ]),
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
      "Plataforma para a GSW Software em microsserviços Java 21 com Spring (gateway, gestão, apontamento e auditoria), MySQL e MongoDB, autenticação com Keycloak e front-end em React. O gestor acompanha horas, custo real e saldo de cada projeto e aprova os apontamentos.",
      "Platform for GSW Software built as Java 21 + Spring microservices (gateway, management, time entry and audit), MySQL and MongoDB, Keycloak authentication and a React front-end. Managers track hours, actual cost and balance per project and approve time entries.",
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
    stack: ["Java", "Spring", "MySQL", "MongoDB", "Keycloak", "React", "Scrum"],
    repo: "https://github.com/fatec-api/java-the-hutt",
    screenshots: shots("apontamento-de-horas", "Apontamento de Horas", [
      [
        "01-projetos-visao-financeira.webp",
        "Projetos do gestor com gasto e orçamento",
        "Manager's projects with spend and budget",
      ],
      [
        "02-detalhe-do-projeto.webp",
        "Detalhe do projeto com profissionais alocados",
        "Project detail with allocated professionals",
      ],
      [
        "03-saldo-do-projeto.webp",
        "Visão financeira: orçamento, custo real e saldo",
        "Financial view: budget, actual cost and balance",
      ],
      [
        "04-aprovacao-de-apontamentos.webp",
        "Aprovação dos apontamentos de horas pelo gestor",
        "Manager approval of time entries",
      ],
    ]),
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
    screenshots: shots("pulso-urbano", "Pulso Urbano", [
      [
        "01-visao-geral.webp",
        "Visão geral das estações monitoradas",
        "Overview of monitored stations",
      ],
      [
        "02-dashboard-qualidade-do-ar.webp",
        "Dashboard de qualidade do ar com IQAr e série temporal",
        "Air quality dashboard with index and time series",
      ],
      [
        "03-inventario-de-estacoes.webp",
        "Inventário de estações com status e bateria",
        "Station inventory with status and battery",
      ],
      [
        "04-grandezas-e-sensores.webp",
        "Cadastro de grandezas medidas pelos sensores",
        "Measured quantities configured for the sensors",
      ],
      [
        "05-alarmes.webp",
        "Alarmes disparados por regra e severidade",
        "Alarms triggered by rule and severity",
      ],
    ]),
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
    screenshots: shots("ordena-app", "Ordena", [
      [
        "01-tarefas-matriz-e-detalhe.webp",
        "Tarefas na matriz de Eisenhower, detalhe com subtarefas e projetos",
        "Tasks in the Eisenhower matrix, detail with subtasks and projects",
      ],
      [
        "02-agenda-produtividade-e-ajustes.webp",
        "Agenda, painel de produtividade e ajustes de tema",
        "Calendar, productivity dashboard and theme settings",
      ],
    ]),
  },
];
