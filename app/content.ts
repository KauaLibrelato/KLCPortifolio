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

type ProjectImage = { src: string; alt: string; width: number; height: number; caption?: string };

type Project = {
  slug: string;
  name: string;
  status: "draft" | "listed" | "published";
  summary?: string;
  context?: string;
  contribution?: string;
  result?: string;
  technologies?: string[];
  image?: ProjectImage;
  gallery?: ProjectImage[];
  source?: string;
  stores?: { appStore?: string; googlePlay?: string };
};

const personal: Project[] = [
  { slug: "casa-fratoni", name: "Casa Fratoni", status: "draft" },
  { slug: "boteco-do-centro", name: "Boteco do Centro", status: "draft" },
  { slug: "quebra-ou-escala", name: "Quebra ou Escala", status: "draft" },
  { slug: "estuda-ai", name: "EstudaAi", status: "draft" },
  { slug: "ninho", name: "Ninho", status: "draft" },
];

const mobileStack = ["React Native", "Expo", "TypeScript"];
const professional: { id: string; company: string; technologies: string[]; source?: string; items: Project[] }[] = [
  {
    id: "picpay",
    company: picpay,
    technologies: ["Kotlin", "Java", "PHP", "PostgreSQL", "MongoDB"],
    items: [
      {
        slug: "picpay-empresas", name: "PicPay Empresas", status: "published",
        stores: {
          appStore: "https://apps.apple.com/br/app/picpay-empresas-conta-pj/id1208271019",
          googlePlay: "https://play.google.com/store/apps/details?id=com.picpay.business",
        },
        summary: "Login, gestão de acessos e redefinição de senha.",
        context: "O PicPay Empresas oferece uma conta digital para CNPJs. No time de Experiência Segura, trabalho nos fluxos de login, gestão de acessos e recuperação de conta.",
        contribution: "Desenvolvo e mantenho os serviços de backend desses fluxos. Investigo problemas reportados pelo suporte, corrijo falhas e atualizo serviços. Também trabalho em validações e notificações por e-mail relacionadas à segurança da conta.",
      },
    ],
  },
  {
    id: "ndd",
    company: ndd,
    source: contacts.LinkedIn,
    technologies: mobileStack,
    items: [
      {
        slug: "nddmove", name: "NDDMove", status: "published",
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.nddcargo.icomprova",
        },
        summary: "Gestão de rotas e comprovação de entregas, inclusive offline.",
        context: "O aplicativo reúne o acompanhamento de viagens em tempo real, a gestão de rotas e a confirmação digital das entregas.",
        contribution: "Implementei, junto com a equipe, o registro offline de canhotos para comprovar entregas. Trabalhei no armazenamento local com Expo SQLite e nos serviços que enviavam os registros ao backend quando a conexão voltava. Também fiz ajustes visuais, refatorei partes do app e implementei o fluxo de CI/CD para gerar APKs de teste e builds destinados à loja.",
        technologies: [...mobileStack, "Expo SQLite", "Jest", "APIs REST"],
      },
    ],
  },
  {
    id: "useall",
    company: useall,
    source: contacts.LinkedIn,
    technologies: ["React Native", "JavaScript"],
    items: [
      {
        slug: "useall-app", name: "Useall App 3.0", status: "published",
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=br.com.useall.testeuseapp",
        },
        summary: "Comunicação e colaboração entre equipes.",
        context: "As equipes podem conversar por chat, compartilhar documentos e acompanhar tarefas e comunicados da empresa no mesmo aplicativo.",
        contribution: "Adaptei o Useall App 3.0 para funcionar online, removendo o suporte ao modo offline do aplicativo interno. Trabalhei na comunicação do chat, corrigi bugs, atualizei versões do app e publiquei atualizações nas lojas.",
      },
      {
        slug: "izy-vistoriador", name: "iZY Vistoriador", status: "published",
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=br.com.useall.izyvistoria",
        },
        summary: "Laudos e imagens de vistorias.",
        context: "O vistoriador revisa o laudo enviado pelo atendente e anexa as fotos diretamente no aplicativo, sem precisar transferi-las entre aparelhos.",
        contribution: "Corrigi falhas no envio de fotos das vistorias e na listagem de vistorias já realizadas. Também participei da manutenção do aplicativo e das atualizações de versão para publicação nas lojas.",
      },
    ],
  },
  {
    id: "ada",
    company: ada,
    source: contacts.LinkedIn,
    technologies: mobileStack,
    items: [
      {
        slug: "livros-escolares", name: "Livros Escolares", status: "published",
        stores: {
          appStore: "https://apps.apple.com/br/app/livros-escolares/id6463234816",
          googlePlay: "https://play.google.com/store/apps/details?id=com.livrosescolares.app",
        },
        summary: "Compra de materiais escolares e uniformes.",
        context: "Pais e responsáveis podem consultar o catálogo, comprar pelo aplicativo e acompanhar novidades e promoções.",
        contribution: "Participei do desenvolvimento desde o início, adaptando a base do app Polipet para o catálogo escolar. Trabalhei nas telas e na integração de vendas via GraphQL.",
        technologies: [...mobileStack, "GraphQL"],
      },
      {
        slug: "imbraforte-blindados", name: "Imbraforte Blindados", status: "published",
        stores: {
          appStore: "https://apps.apple.com/br/app/imbraforte/id6456891981",
          googlePlay: "https://play.google.com/store/apps/details?id=com.adalovelace.dev.imbraforte",
        },
        summary: "Controle de dispositivos de segurança.",
        context: "O aplicativo permite monitorar e controlar cofres e fechaduras.",
        contribution: "Iniciei o desenvolvimento mobile e trabalhei nas telas, na integração com o backend e na comunicação por Bluetooth com as fechaduras.",
      },
      {
        slug: "jugasa", name: "Jugasa", status: "published",
        stores: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.jugasa.app",
        },
        summary: "Pós-venda e manutenção de veículos.",
        context: "O cliente acompanha a manutenção do veículo, consulta peças e pode trocar pontos acumulados nas compras por peças e serviços.",
        contribution: "Iniciei o desenvolvimento mobile e trabalhei nas telas e na integração com o backend, incluindo a parte de análise dos veículos.",
      },
      {
        slug: "polipet", name: "Polipet", status: "published",
        stores: {
          appStore: "https://apps.apple.com/br/app/polipet/id1612660053",
          googlePlay: "https://play.google.com/store/apps/details?id=com.adalovelace.polipet",
        },
        summary: "Compras de produtos para pets pelo celular.",
        context: "O app da Polipet oferece um catálogo de produtos para pets e permite fazer compras pelo celular.",
        contribution: "Entrei com o app já em andamento e atuei principalmente na manutenção, fazendo ajustes e adicionando funcionalidades.",
        source: undefined,
      },
      {
        slug: "darwin-saude", name: "Darwin Saúde", status: "published",
        stores: {
          appStore: "https://apps.apple.com/br/app/darwin-sa%C3%BAde/id1660809256",
          googlePlay: "https://play.google.com/store/apps/details?id=com.darwinapp.app",
        },
        summary: "Histórico de saúde no celular ou tablet.",
        context: "O Darwin reúne dados de diferentes sistemas de prontuário. O paciente pode consultar exames, receitas e vacinas no mesmo aplicativo.",
        contribution: "Iniciei o app e desenvolvi as telas da primeira versão. Entre 2022 e 2023, também fiz manutenção e adicionei funcionalidades.",
      },
    ],
  },
];

export type PortfolioProject = Project & { company?: string };

export const personalProjects = personal.filter(project => project.status !== "draft");
export const companies = professional.map(({ id, company, technologies, source, items }) => ({
  id,
  company,
  projects: items
    .filter(project => project.status !== "draft")
    .map(project => ({ company, technologies, source, ...project })),
})).filter(group => group.projects.length > 0);

export const details: PortfolioProject[] = [
  ...personalProjects,
  ...companies.flatMap(group => group.projects),
].filter(project => project.status === "published");
