export const profile = {
  first: "Kauã",
  last: "Librelato",
  role: "Engenheiro de software",
  introduction: "No NDDMove, desenvolvi recursos que funcionam sem internet. Hoje, trabalho no backend de login e gestão de acessos do PicPay Empresas.",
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
    description: "Desenvolvi aplicativos com React Native, Expo e TypeScript. Participei do planejamento, da integração com APIs REST, dos testes e da publicação nas lojas.",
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
    technologies: ["Kotlin", "Java"],
    items: [
      {
        slug: "picpay-empresas", name: "PicPay Empresas", status: "published",
        summary: "Login, gestão de acessos e redefinição de senha.",
        context: "O time de Experiência Segura cuida de como os usuários entram no PicPay Empresas, gerenciam seus acessos e recuperam a conta quando esquecem a senha.",
        contribution: "Desenvolvo e mantenho serviços de backend para autenticação, controle de perfis de acesso e redefinição de senha.",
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
        summary: "Gestão de rotas e comprovação de entregas.",
        context: "O aplicativo reúne o acompanhamento de viagens em tempo real, a gestão de rotas e a confirmação digital das entregas.",
        contribution: "Implementei funcionalidades offline para permitir consultas e operações sem conexão. Também trabalhei na integração com APIs REST, na arquitetura e no desempenho do aplicativo.",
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
        summary: "Comunicação e colaboração entre equipes.",
        context: "As equipes podem conversar por chat, compartilhar documentos e acompanhar tarefas e comunicados da empresa no mesmo aplicativo.",
        contribution: "Trabalhei na manutenção do Useall App 3.0 e na migração de versões legadas do aplicativo.",
      },
      {
        slug: "izy-vistoriador", name: "iZY Vistoriador", status: "published",
        summary: "Laudos e imagens de vistorias.",
        context: "O vistoriador revisa o laudo enviado pelo atendente e anexa as fotos diretamente no aplicativo, sem precisar transferi-las entre aparelhos.",
        contribution: "Participei da manutenção e da atualização do iZY Vistoriador, migrando versões legadas para versões mais recentes.",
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
        summary: "Compra de materiais escolares e uniformes.",
        context: "Pais e responsáveis podem consultar o catálogo, comprar pelo aplicativo e acompanhar novidades e promoções.",
      },
      {
        slug: "imbraforte-blindados", name: "Imbraforte Blindados", status: "published",
        summary: "Controle de dispositivos de segurança.",
        context: "O aplicativo permite monitorar e controlar cofres e fechaduras.",
      },
      {
        slug: "jugasa", name: "Jugasa", status: "published",
        summary: "Pós-venda e manutenção de veículos.",
        context: "O cliente acompanha a manutenção do veículo, consulta peças e pode trocar pontos acumulados nas compras por peças e serviços.",
      },
      {
        slug: "polipet", name: "Polipet", status: "published",
        summary: "Aplicativo que desenvolvi na Ada Software House com React Native, Expo e TypeScript.",
        source: undefined,
      },
      {
        slug: "darwin-saude", name: "Darwin Saúde", status: "published",
        summary: "Histórico de saúde no celular ou tablet.",
        context: "O Darwin reúne dados de diferentes sistemas de prontuário. O paciente pode consultar exames, receitas e vacinas no mesmo aplicativo.",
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
