import { details, education, experience, type PortfolioProject } from "./content";

export const englishProfile = {
  role: "Software engineer",
  introduction: "I built offline features for the NDDMove mobile app. Today I work on the backend for sign-in and access management at PicPay Empresas.",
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
    description: "I developed apps with React Native, Expo and TypeScript. I helped plan features, integrate REST APIs, test the apps and publish them to app stores.",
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
    context: "The Experiência Segura team helps users sign in to PicPay Empresas, manage access and recover their accounts if they forget their passwords.",
    contribution: "I build and maintain backend services for authentication, role-based access and password resets.",
  },
  nddmove: {
    summary: "Route management and proof of delivery.",
    context: "The app combines real-time trip tracking, route management and digital proof of delivery.",
    contribution: "I implemented offline features so users could look up information and work without a connection. I also worked on REST API integration, app architecture and performance.",
  },
  "useall-app": {
    summary: "Team communication and collaboration.",
    context: "Teams can chat, share documents and track tasks and company announcements in one app.",
    contribution: "I maintained Useall App 3.0 and helped migrate legacy versions of the app.",
  },
  "izy-vistoriador": {
    summary: "Inspection reports and photos.",
    context: "Inspectors can review reports and attach photos in the app without transferring them between devices.",
    contribution: "I helped maintain iZY Vistoriador and upgrade legacy versions.",
  },
  "livros-escolares": {
    summary: "Shopping for school supplies and uniforms.",
    context: "Parents and guardians can browse the catalog, order supplies and keep up with news and promotions.",
  },
  "imbraforte-blindados": {
    summary: "Security device controls.",
    context: "The app lets users monitor and control safes and locks.",
  },
  jugasa: {
    summary: "After-sales service and vehicle maintenance.",
    context: "Customers can track vehicle maintenance, look up parts and redeem loyalty points for parts and services.",
  },
  polipet: {
    summary: "An app I built at Ada Software House with React Native, Expo and TypeScript.",
  },
  "darwin-saude": {
    summary: "Health records on phones and tablets.",
    context: "Darwin brings together data from different medical record systems. Patients can view test results, prescriptions and vaccination records in one app.",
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
