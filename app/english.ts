import { details, education, experience, type PortfolioProject } from "./content";

export const englishProfile = {
  role: "Software engineer",
  introduction: "From mobile apps to backend services, I enjoy building products, exploring new technologies and sharing what I learn along the way.",
};

export const jobs: Record<string, { description: string; periods: string[] }> = {
  PicPay: {
    periods: ["Feb 2026 – present", "Jun 2025 – Feb 2026"],
    description: "I moved from junior to mid-level engineer at PicPay. I now work on the Experiência Segura team at PicPay Empresas, building backend services for sign-in, access management and password resets with Kotlin and Java.",
  },
  "NDD Tech Brasil": {
    periods: ["Jul 2024 – Jun 2025"],
    description: "I built offline features for NDDMove with React Native, Expo and TypeScript and worked on the app’s performance and stability.",
  },
  "Useall Software": {
    periods: ["Oct 2023 – Jul 2024"],
    description: "On the R&D team, I upgraded legacy apps and built features with React Native and JavaScript.",
  },
  "Ada Software House": {
    periods: ["May 2022 – Sep 2023"],
    description: "I built mobile apps with React Native, Expo and TypeScript, from screens to backend integration. I started the Darwin Saúde, Imbraforte Blindados, Jugasa and Livros Escolares apps and helped maintain and extend Polipet.",
  },
};

export const courses: Record<string, { course: string; period: string; status: string }> = {
  Descomplica: {
    course: "MBA in Leadership and People Management",
    period: "Dec 2026 – present",
    status: "In progress · Expected Jun 2027",
  },
  SATC: {
    course: "Bachelor’s Degree in Software Engineering",
    period: "Feb 2022 – Dec 2025",
    status: "Completed",
  },
  IFSC: {
    course: "Integrated High School and Technical Program in Mechatronics",
    period: "Feb 2019 – Feb 2022",
    status: "Completed",
  },
};

export const projects: Record<string, Pick<PortfolioProject, "summary" | "context" | "contribution" | "result">> = {
  "picpay-empresas": {
    summary: "Sign-in, access management and password resets.",
    context: "PicPay Empresas offers a digital account for registered businesses in Brazil. On the Experiência Segura team, I work on sign-in, access management and account recovery.",
    contribution: "I develop and maintain backend services for authentication, access management and account recovery. My work includes investigating incidents reported by support, resolving defects, upgrading services and implementing account security checks and email notifications.",
  },
  nddmove: {
    summary: "Route management and proof of delivery, including offline capture.",
    context: "The app combines real-time trip tracking, route management and digital proof of delivery.",
    contribution: "I helped implement offline proof-of-delivery capture, using Expo SQLite for local persistence and synchronizing records with the backend once connectivity was restored. I also contributed to interface improvements and refactoring, and implemented automated Android builds for testing and release.",
  },
  "useall-app": {
    summary: "Team communication and collaboration.",
    context: "Teams can chat, share documents and track tasks and company announcements in one app.",
    contribution: "I adapted the internal app to operate online by removing offline support. I worked on chat communication, resolved defects and upgraded the app, including publishing releases to app stores.",
  },
  "izy-vistoriador": {
    summary: "Inspection reports and photos.",
    context: "Inspectors can review reports and attach photos in the app without transferring them between devices.",
    contribution: "I resolved issues affecting photo uploads and the display of completed inspections. I also contributed to app maintenance and to the updates needed for app store releases.",
  },
  "livros-escolares": {
    summary: "Shopping for school supplies and uniforms.",
    context: "Parents and guardians can browse the catalog, order supplies and keep up with news and promotions.",
    contribution: "I contributed from the start of development, adapting the Polipet codebase for the school supplies catalog. I built interfaces and contributed to sales integration through GraphQL.",
  },
  "imbraforte-blindados": {
    summary: "Security device controls.",
    context: "The app lets users monitor and control safes and locks.",
    contribution: "I initiated mobile development and worked on the interfaces, backend integration and Bluetooth communication with the locks.",
  },
  jugasa: {
    summary: "After-sales service and vehicle maintenance.",
    context: "Customers can track vehicle maintenance, look up parts and redeem loyalty points for parts and services.",
    contribution: "I initiated mobile development and worked on the interfaces and backend integration, including vehicle assessment features.",
  },
  polipet: {
    summary: "Shop for pet supplies on mobile.",
    context: "The Polipet app lets shoppers browse a catalog of pet supplies and place orders on their phones.",
    contribution: "I maintained the existing e-commerce app, resolved defects and implemented new features.",
  },
  "darwin-saude": {
    summary: "Health records on phones and tablets.",
    context: "Darwin brings together data from different medical record systems. Patients can view test results, prescriptions and vaccination records in one app.",
    contribution: "I initiated development and implemented the interfaces for the first release. From 2022 to 2023, I also maintained the app and extended its functionality.",
  },
};

// Fail the static build before a partially translated project reaches production.
for (const project of details) {
  const translation = projects[project.slug];
  for (const key of ["summary", "context", "contribution", "result"] as const) {
    if (project[key] && !translation?.[key]?.trim()) {
      throw new Error(`Missing English text: ${project.slug} / ${key}`);
    }
  }
}
for (const job of experience) {
  if (jobs[job.company]?.periods.length !== job.roles.length) {
    throw new Error(`Check English role periods for ${job.company}`);
  }
}
for (const item of education) {
  if (!courses[item.institution]) throw new Error(`Missing English course for ${item.institution}`);
}
