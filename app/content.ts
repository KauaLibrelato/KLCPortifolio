export const profile = {
  first: "Kauã",
  last: "Librelato",
  role: "Engenheiro de software",
  introduction: "Do mobile ao backend, gosto de construir produtos, explorar novas tecnologias e compartilhar o que aprendo pelo caminho.",
  handle: "@klc_dev",
};

export const contacts = {
  GitHub: "https://github.com/KauaLibrelato",
  LinkedIn: "https://www.linkedin.com/in/kaua-librelato-da-costa/",
  Instagram: "https://www.instagram.com/klc_dev/",
  X: "https://x.com/klc_dev",
};

// Períodos do currículo do LinkedIn, complementados por Kauã.
const picpay = "PicPay";
const ndd = "NDD Tech Brasil";
const useall = "Useall Software";
const ada = "Ada Software House";

export const experience = [
  {
    company: picpay,
    roles: [
      { title: "Mid-Level Software Engineer", period: "Fev. 2026 – atual", current: true },
      { title: "Junior Software Engineer", period: "Jun. 2025 – fev. 2026" },
    ],
    description: "No PicPay, passei de júnior a pleno. Hoje, faço parte do time de Experiência Segura do PicPay Empresas e trabalho com Kotlin e Java no backend de login, gestão de acessos e redefinição de senha.",
  },
  {
    company: ndd,
    roles: [{ title: "Mobile Developer", period: "Jul. 2024 – jun. 2025" }],
    description: "Trabalhei no NDDMove com React Native, Expo e TypeScript. Implementei funcionalidades para uso sem conexão e trabalhei no desempenho e na estabilidade do aplicativo.",
  },
  {
    company: useall,
    roles: [{ title: "Mobile Developer", period: "Out. 2023 – jul. 2024" }],
    description: "Na equipe de Pesquisa e Desenvolvimento, migrei aplicativos legados para versões mais recentes e desenvolvi funcionalidades em React Native e JavaScript.",
  },
  {
    company: ada,
    roles: [{ title: "Mobile Developer", period: "Mai. 2022 – set. 2023" }],
    description: "Desenvolvi aplicativos com React Native, Expo e TypeScript, das telas à integração com o backend. Iniciei os apps Darwin Saúde, Imbraforte Blindados, Jugasa e Livros Escolares e ajudei a manter e evoluir o app Polipet.",
  },
];

export const education = [
  {
    institution: "Descomplica",
    course: "MBA em Liderança e Gestão de Pessoas",
    period: "Dez. 2026 – atual",
    status: "Em curso · Conclusão prevista para jun. 2027",
  },
  {
    institution: "SATC",
    course: "Bacharelado em Engenharia de Software",
    period: "Fev. 2022 – dez. 2025",
    status: "Concluído",
  },
  {
    institution: "IFSC",
    course: "Ensino Médio Técnico Integrado em Mecatrônica",
    period: "Fev. 2019 – fev. 2022",
    status: "Concluído",
  },
];

export type ProjectImage = { src: string; alt: string; altEn?: string; width: number; height: number; caption?: string; store?: "Google Play" };

type Project = {
  slug: string;
  name: string;
  status: "draft" | "listed" | "published";
  summary?: string;
  context?: string;
  contribution?: string;
  result?: string;
  technologies?: string[];
  tone?: "marinho" | "laranja" | "nevoa" | "pessego";
  image?: ProjectImage;
  gallery?: ProjectImage[];
  site?: { url: string; label: string; labelEn: string };
  stores?: { appStore?: string; appStoreVersion?: string; googlePlay?: string };
};

const personal: Project[] = [
  {
    slug: "quebra-ou-escala", name: "Quebra ou Escala", status: "published", tone: "laranja",
    image: { src: "/projetos/quebra-ou-escala-web-1.webp", alt: "Rodada do Quebra ou Escala com duas decisões e os indicadores da startup", altEn: "A Quebra ou Escala round with two decisions and the startup’s metrics", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/quebra-ou-escala-web-2.webp", alt: "Resultado de uma decisão, com o fechamento do mês da startup", altEn: "Outcome of a decision, with the startup’s monthly books", width: 1440, height: 875 },
      { src: "/projetos/quebra-ou-escala-web-3.webp", alt: "Evento de risco alto sobre um investidor que financiou um concorrente", altEn: "High-risk event about an investor who funded a competitor", width: 1440, height: 875 },
      { src: "/projetos/quebra-ou-escala-web-4.webp", alt: "Resultado final Empresa sustentável e os momentos marcantes da partida", altEn: "Final result, a sustainable business, with the key moments of the run", width: 1440, height: 875 },
    ],
    site: { url: "https://quebra-ou-escala.vercel.app/", label: "Jogar no navegador", labelEn: "Play in the browser (in Portuguese)" },
    summary: "Jogo sobre administrar uma startup.",
    context: "Quebra ou Escala é um jogo de navegador em que você funda uma startup e toma uma decisão por rodada. Cada escolha afeta o caixa, a receita e a equipe. A partida pode acabar em falência, aquisição, negócio sustentável ou em outro dos 17 finais.",
    contribution: "Criei e desenvolvi o jogo. Separei as regras da interface para que cada partida possa ser testada e reproduzida: o mesmo cenário, com as mesmas escolhas, leva sempre ao mesmo final. Para ajustar o equilíbrio, simulei 10 mil partidas automáticas.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest", "Playwright"],
  },
  {
    slug: "ninho", name: "Ninho", status: "published", tone: "nevoa",
    image: { src: "/projetos/ninho-1.webp", alt: "Painel do Ninho com o andamento da lista, gastos e itens por categoria, com dados de exemplo", altEn: "Ninho dashboard with list progress, spending and items by category, using sample data", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/ninho-2.webp", alt: "Lista privada do Ninho com prioridade, situação e valor de cada item", altEn: "Private Ninho list with each item’s priority, status and price", width: 1440, height: 875 },
      { src: "/projetos/ninho-3.webp", alt: "Lista pública do Ninho para quem quer presentear, sem preços", altEn: "Public Ninho list for people who want to give a gift, without prices", width: 1440, height: 875 },
      { src: "/projetos/ninho-4.webp", alt: "Financeiro do Ninho com o resumo do mês e as próximas parcelas", altEn: "Ninho finances with the monthly summary and upcoming installments", width: 1440, height: 875 },
    ],
    site: { url: "https://ninho-nu.vercel.app/", label: "Abrir o Ninho", labelEn: "Open Ninho (in Portuguese)" },
    summary: "Lista de compras e presentes para a casa.",
    context: "O Ninho organiza o que falta em uma casa, o que já foi comprado e os presentes recebidos. Quem mora nela acompanha itens, gastos e parcelas em um painel privado. Amigos e familiares recebem um link com a lista pública e podem escolher o que presentear.",
    contribution: "Criei e desenvolvi o Ninho, do painel ao banco de dados. A lista pública mostra só os itens que os donos escolhem publicar, sem preços nem contatos, e cada pessoa da casa tem seu nível de acesso. O financeiro conversa com a lista: registrar uma compra marca o item como comprado, e cancelar a última compra devolve o item para os pendentes.",
    technologies: ["React", "TypeScript", "Next.js", "Vite", "Supabase"],
  },
  {
    slug: "apera", name: "Apera", status: "published", tone: "pessego",
    image: { src: "/projetos/apera-1.webp", alt: "Página inicial do Apera, com cartões de preço e variação de ações", altEn: "Apera home page, with cards showing stock prices and changes", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/apera-2.webp", alt: "Tela de cadastro do Apera, com nome, e-mail, senha e confirmação de senha", altEn: "Apera sign-up screen, with name, email, password and password confirmation", width: 1440, height: 875 },
    ],
    summary: "Acompanhamento de investimentos.",
    context: "O Apera mostra cotações de ações e permite registrar uma carteira de investimentos. Foi um trabalho de faculdade de 2023. Fiz a interface e o backend em grupo, com Jean Nesi e outros colegas.",
    contribution: "Na interface, criei a primeira versão das telas de cadastro e de dados pessoais, trabalhei no tema visual e fiz a tela de ativos favoritos. No backend em Java, participei da modelagem dos dados, fiz a edição e a exclusão de pessoas e empresas e melhorei a parte de ativos favoritos.",
    technologies: ["React", "TypeScript", "Vite", "Styled Components", "Java", "Spring Boot", "PostgreSQL"],
  },
  {
    slug: "estuda-ai", name: "EstudaAi", status: "published", tone: "marinho",
    image: { src: "/projetos/estuda-ai-1.webp", alt: "Quadro de estudos do EstudaAi com as colunas A fazer, Estudando, Revisar e Concluído, com dados de exemplo", altEn: "EstudaAi study board with to-do, studying, review and done columns, using sample data", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/estuda-ai-2.webp", alt: "Janela para criar um card de estudo com título, descrição, dia, tempo e status", altEn: "Dialog for creating a study card with title, description, day, time and status", width: 1440, height: 875 },
      { src: "/projetos/estuda-ai-3.webp", alt: "Página inicial do EstudaAi com a prévia de um plano de estudos", altEn: "EstudaAi home page with a preview of a study plan", width: 1440, height: 875 },
    ],
    summary: "Quadros para organizar os estudos.",
    context: "O EstudaAi transforma a preparação para uma prova em um quadro visual. O estudante divide o conteúdo em cards, arrasta cada um conforme avança e acompanha o progresso até a data da avaliação. O projeto começou como um trabalho de faculdade.",
    contribution: "Na versão da faculdade, Jean Nesi e eu ficamos com o front-end. Depois da entrega, continuei o projeto: refiz as telas em Next.js, adicionei login e banco de dados com Supabase e integrei pagamentos com a AbacatePay em ambiente de testes.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "AbacatePay"],
  },
  {
    slug: "casa-fratoni", name: "Casa Fratoni", status: "published", tone: "marinho",
    image: { src: "/projetos/casa-fratoni-1.webp", alt: "Tela inicial da Casa Fratoni com pedidos e eventos em aberto, com dados fictícios", altEn: "Casa Fratoni overview with open orders and events, using fictional data", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/casa-fratoni-2.webp", alt: "Pedido da Casa Fratoni com total, custo, lucro e pagamento, com dados fictícios", altEn: "Casa Fratoni order with total, cost, profit and payment, using fictional data", width: 1440, height: 875 },
      { src: "/projetos/casa-fratoni-3.webp", alt: "Receitas da Casa Fratoni com custo, preço e lucro estimado, com dados fictícios", altEn: "Casa Fratoni recipes with cost, price and estimated profit, using fictional data", width: 1440, height: 875 },
      { src: "/projetos/casa-fratoni-4.webp", alt: "Tela de produção da Casa Fratoni com os eventos confirmados, com dados fictícios", altEn: "Casa Fratoni production screen with confirmed events, using fictional data", width: 1440, height: 875 },
    ],
    summary: "Gestão de pedidos e custos para uma confeitaria.",
    context: "A Casa Fratoni é uma confeitaria artesanal. O sistema reúne pedidos, clientes, receitas, insumos, produção e eventos e mostra o custo, o preço e o lucro de cada pedido. Ele é de uso interno, por isso as fotos usam dados fictícios.",
    contribution: "Desenvolvi o sistema, da interface ao banco de dados. O custo de cada receita usa o preço da última compra dos insumos. Cada pedido guarda os custos e o lucro do momento em que foi salvo, então uma mudança de preço não altera o histórico. Também fiz os orçamentos em PDF e imagem e o controle de eventos e festivais.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    slug: "boteco-do-centro", name: "Boteco do Centro", status: "published", tone: "nevoa",
    image: { src: "/projetos/boteco-do-centro-1.webp", alt: "Fechamentos de caixa do Boteco do Centro por dia e forma de pagamento, com dados fictícios", altEn: "Boteco do Centro daily cash closings by payment method, using fictional data", width: 1440, height: 875 },
    gallery: [
      { src: "/projetos/boteco-do-centro-2.webp", alt: "Formulário de fechamento de caixa com o total calculado, com dados fictícios", altEn: "Cash closing form with the calculated total, using fictional data", width: 1440, height: 875 },
      { src: "/projetos/boteco-do-centro-3.webp", alt: "Compras e despesas do Boteco do Centro com filtros, com dados fictícios", altEn: "Boteco do Centro purchases and expenses with filters, using fictional data", width: 1440, height: 875 },
      { src: "/projetos/boteco-do-centro-4.webp", alt: "Gráficos de saídas por categoria e entradas por forma de pagamento, com dados fictícios", altEn: "Charts of expenses by category and income by payment method, using fictional data", width: 1440, height: 875 },
    ],
    summary: "Controle financeiro para um bar.",
    context: "O sistema organiza as finanças de um bar. Nele ficam registrados o fechamento de caixa de cada dia, as compras e as despesas. O painel e os relatórios mostram entradas, saídas e saldo do período. Ele é de uso interno, por isso as fotos usam dados fictícios.",
    contribution: "Desenvolvi a interface, as regras de cálculo e o banco de dados. Os totais são calculados em centavos inteiros, para evitar erros de arredondamento, e o mês segue o ciclo do bar, do dia 7 ao dia 6. Também fiz a exportação dos relatórios em CSV e PDF.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Recharts", "Vitest"],
  },
];

// Capturas extras em public/projetos/, numeradas a partir de 2: slug-2.webp, slug-3.webp…
const playShots = (slug: string, count: number, width: number, height: number): ProjectImage[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/projetos/${slug}-${i + 2}.webp`, alt: "Captura oficial do aplicativo", width, height, store: "Google Play",
  }));

const mobileStack = ["React Native", "Expo", "TypeScript"];
const professional: { id: string; company: string; technologies: string[]; items: Project[] }[] = [
  {
    id: "picpay",
    company: picpay,
    technologies: ["Kotlin", "Java", "PHP", "PostgreSQL", "MongoDB"],
    items: [
      {
        slug: "picpay-empresas", name: "PicPay Empresas", status: "published", tone: "marinho",
        image: { src: "/projetos/picpay-empresas.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("picpay-empresas", 3, 506, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/picpay-empresas-conta-pj/id1208271019",
          googlePlay: "https://play.google.com/store/apps/details?id=com.picpay.business",
        },
        summary: "Login, gestão de acessos e redefinição de senha.",
        context: "O PicPay Empresas oferece uma conta digital para CNPJs. No time de Experiência Segura, trabalho nos fluxos de login, gestão de acessos e recuperação de conta.",
        contribution: "Desenvolvo e mantenho serviços de backend para autenticação, gestão de acessos e recuperação de conta. Minha atuação inclui a investigação de incidentes reportados pelo suporte, a correção de falhas, a atualização de serviços e a implementação de validações e notificações de segurança por e-mail.",
      },
    ],
  },
  {
    id: "ndd",
    company: ndd,
    technologies: mobileStack,
    items: [
      {
        slug: "nddmove", name: "NDDMove", status: "published", tone: "nevoa",
        image: { src: "/projetos/nddmove.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("nddmove", 3, 360, 640),
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.nddcargo.icomprova",
        },
        summary: "Gestão de rotas e comprovação de entregas, inclusive offline.",
        context: "O aplicativo reúne o acompanhamento de viagens em tempo real, a gestão de rotas e a confirmação digital das entregas.",
        contribution: "Participei da implementação do registro offline de comprovantes de entrega, com persistência local via Expo SQLite e sincronização com o backend após o restabelecimento da conexão. Também contribuí para ajustes de interface e refatorações, além de implementar a automação de builds Android para testes e publicação.",
        technologies: [...mobileStack, "Expo SQLite", "Jest", "APIs REST"],
      },
    ],
  },
  {
    id: "useall",
    company: useall,
    technologies: ["React Native", "JavaScript"],
    items: [
      {
        slug: "useall-app", name: "Useall App 3.0", status: "published", tone: "pessego",
        image: { src: "/projetos/useall-app.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("useall-app", 2, 506, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/useall-app-4-0/id6736486610",
          appStoreVersion: "4.0",
          googlePlay: "https://play.google.com/store/apps/details?id=br.com.useall.testeuseapp",
        },
        summary: "Comunicação e colaboração entre equipes.",
        context: "As equipes podem conversar por chat, compartilhar documentos e acompanhar tarefas e comunicados da empresa no mesmo aplicativo.",
        contribution: "Adaptei o aplicativo interno para operação online, removendo o suporte ao modo offline. Atuei na comunicação do chat, na correção de falhas e na atualização de versões, incluindo a publicação de novas versões nas lojas.",
      },
      {
        slug: "izy-vistoriador", name: "iZY Vistoriador", status: "published", tone: "nevoa",
        image: { src: "/projetos/izy-vistoriador.webp", alt: "Captura oficial do aplicativo", width: 415, height: 900, store: "Google Play" },
        gallery: playShots("izy-vistoriador", 2, 415, 900),
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=br.com.useall.izyvistoria",
        },
        summary: "Laudos e imagens de vistorias.",
        context: "O vistoriador revisa o laudo enviado pelo atendente e anexa as fotos diretamente no aplicativo, sem precisar transferi-las entre aparelhos.",
        contribution: "Corrigi falhas no envio de fotos e na exibição do histórico de vistorias concluídas. Também contribuí para a manutenção do aplicativo e para as atualizações necessárias à publicação nas lojas.",
      },
    ],
  },
  {
    id: "ada",
    company: ada,
    technologies: mobileStack,
    items: [
      {
        slug: "livros-escolares", name: "Livros Escolares", status: "published", tone: "marinho",
        image: { src: "/projetos/livros-escolares.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("livros-escolares", 3, 506, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/livros-escolares/id6463234816",
          googlePlay: "https://play.google.com/store/apps/details?id=com.livrosescolares.app",
        },
        summary: "Compra de materiais escolares e uniformes.",
        context: "Pais e responsáveis podem consultar o catálogo, comprar pelo aplicativo e acompanhar novidades e promoções.",
        contribution: "Participei do desenvolvimento desde o início, adaptando a base do Polipet para a venda de livros e materiais escolares. A adaptação incluiu o novo design das telas, os ajustes necessários ao catálogo escolar e a integração com a plataforma de e-commerce Tray via GraphQL.",
        technologies: [...mobileStack, "GraphQL", "Tray"],
      },
      {
        slug: "imbraforte-blindados", name: "Imbraforte Blindados", status: "published", tone: "laranja",
        image: { src: "/projetos/imbraforte-blindados.webp", alt: "Captura oficial do aplicativo", width: 415, height: 900, store: "Google Play" },
        gallery: playShots("imbraforte-blindados", 2, 416, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/imbraforte/id6456891981",
          googlePlay: "https://play.google.com/store/apps/details?id=com.adalovelace.dev.imbraforte",
        },
        summary: "Controle de dispositivos de segurança.",
        context: "O aplicativo permite controlar e gerenciar cofres e fechaduras pelo celular, além de definir quem tem acesso a eles, incluindo convidados.",
        contribution: "Iniciei o desenvolvimento do aplicativo mobile e atuei nas interfaces e na integração com o backend. Trabalhei no controle de cofres e fechaduras, na conexão via Bluetooth, na configuração dos dispositivos e na gestão de acessos e convidados.",
      },
      {
        slug: "jugasa", name: "Jugasa", status: "published", tone: "pessego",
        image: { src: "/projetos/jugasa.webp", alt: "Captura oficial do aplicativo", width: 414, height: 736, store: "Google Play" },
        gallery: playShots("jugasa", 2, 414, 736),
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.jugasa.app",
        },
        summary: "Pós-venda e manutenção de veículos.",
        context: "O aplicativo é voltado ao pós-venda de carros. O cliente consulta seus veículos, acompanha a manutenção, busca peças e lê notícias. No programa de fidelidade, os pontos acumulados podem ser trocados por peças e serviços.",
        contribution: "Iniciei o desenvolvimento do aplicativo mobile, com atuação nas interfaces e na integração com o backend, incluindo a área de verificação dos veículos do cliente.",
      },
      {
        slug: "polipet", name: "Polipet", status: "published", tone: "marinho",
        image: { src: "/projetos/polipet.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("polipet", 3, 506, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/polipet/id1612660053",
          googlePlay: "https://play.google.com/store/apps/details?id=com.adalovelace.polipet",
        },
        summary: "Compras de produtos para pets pelo celular.",
        context: "O app da Polipet oferece um catálogo de produtos para pets e permite fazer compras pelo celular.",
        contribution: "Atuei na manutenção e na evolução do aplicativo. Corrigi falhas, principalmente visuais, criei telas e fluxos de navegação e ajustei consultas GraphQL. Também preparei telas para a Black Friday e trabalhei em refatorações, migrações e atualizações de dependências.",
        technologies: [...mobileStack, "GraphQL"],
      },
      {
        slug: "darwin-saude", name: "Darwin Saúde", status: "published", tone: "nevoa",
        image: { src: "/projetos/darwin-saude.webp", alt: "Captura oficial do aplicativo", width: 506, height: 900, store: "Google Play" },
        gallery: playShots("darwin-saude", 2, 506, 900),
        stores: {
          appStore: "https://apps.apple.com/br/app/darwin-sa%C3%BAde/id1660809256",
          googlePlay: "https://play.google.com/store/apps/details?id=com.darwinapp.app",
        },
        summary: "Histórico de saúde no celular ou tablet.",
        context: "O Darwin reúne dados de diferentes sistemas de prontuário. O paciente pode consultar exames, receitas e vacinas no mesmo aplicativo.",
        contribution: "Iniciei o desenvolvimento do aplicativo e implementei as interfaces da primeira versão. Trabalhei no envio e recebimento de prescrições, nos laudos médicos, nos exames e no controle de saúde do paciente, além da busca de médicos e da consulta e confirmação de agendamentos. Entre 2022 e 2023, também atuei na manutenção e na evolução dessas funcionalidades.",
      },
    ],
  },
];

export type PortfolioProject = Project & { company?: string };

export const personalProjects = personal.filter(project => project.status !== "draft");
export const companies = professional.map(({ id, company, technologies, items }) => ({
  id,
  company,
  projects: items
    .filter(project => project.status !== "draft")
    .map(project => ({ company, technologies, ...project })),
})).filter(group => group.projects.length > 0);

export const details: PortfolioProject[] = [
  ...personalProjects,
  ...companies.flatMap(group => group.projects),
].filter(project => project.status === "published");
