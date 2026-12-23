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
  "casa-fratoni": {
    summary: "Order and cost management for a confectionery.",
    context: "Casa Fratoni is an artisan confectionery. The system brings together orders, customers, recipes, supplies, production and events, and shows the cost, price and profit of each order. It is for internal use, so the photos show fictional data.",
    contribution: "I built the system, from the interface to the database. Each recipe’s cost uses the latest purchase price of its supplies. Every order keeps the costs and profit from when it was saved, so price changes don’t alter past records. I also built the PDF and image quotes and the tracking of events and festivals.",
  },
  "boteco-do-centro": {
    summary: "Finance tracking for a bar.",
    context: "The system organizes the finances of a bar. It records each day’s cash closing, purchases and expenses. The dashboard and reports show income, expenses and balance for the period. It is for internal use, so the photos show fictional data.",
    contribution: "I built the interface, the calculation rules and the database. Totals are calculated in whole cents to avoid rounding errors, and the month follows the bar’s own cycle, from the 7th to the 6th. I also built the CSV and PDF report exports.",
  },
  "estuda-ai": {
    summary: "Boards for organizing your studies.",
    context: "EstudaAi turns exam preparation into a visual board. Students split the material into cards, drag each one along as they advance and track their progress up to the exam date. It started as a university project.",
    contribution: "In the university version, Jean Nesi and I handled the front end. After it was delivered, I kept working on the project: I rebuilt the screens in Next.js, added sign-in and a database with Supabase, and integrated AbacatePay payments in a test environment.",
  },
  apera: {
    summary: "Investment tracking.",
    context: "Apera shows stock prices and lets users keep an investment portfolio. It was a university project from 2023. I built the interface and the backend in a group with Jean Nesi and other classmates.",
    contribution: "On the interface, I built the first version of the sign-up and personal details screens, worked on the visual theme and built the favorite assets screen. On the Java backend, I helped model the data, built the editing and deletion of people and companies, and improved the favorite assets feature.",
  },
  ninho: {
    summary: "A shopping and gift list for the home.",
    context: "Ninho (“Nest”) keeps track of what a home still needs, what has been bought and the gifts received. The people who live there follow items, spending and installments in a private dashboard. Friends and family get a link to the public list and can choose what to give.",
    contribution: "I designed and built Ninho, from the dashboard to the database. The public list only shows the items its owners choose to publish, without prices or contact details, and each person in the home has their own access level. Finances and the list work together: recording a purchase marks the item as bought, and canceling the last purchase moves it back to pending.",
  },
  "quebra-ou-escala": {
    summary: "A game about running a startup.",
    context: "Quebra ou Escala (“Break or Scale”) is a browser game in which you found a startup and make one decision per round. Each choice affects cash, revenue and the team. A run can end in bankruptcy, an acquisition, a sustainable business or another of its 17 endings.",
    contribution: "I designed and built the game. I kept the rules separate from the interface so every run can be tested and reproduced: the same scenario with the same choices always leads to the same ending. To balance the game, I simulated 10,000 automated runs.",
  },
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
    contribution: "I worked on the app from the start, adapting the Polipet codebase to sell school books and supplies. This included the new screen design, the changes needed for the school catalog and the integration with the Tray e-commerce platform through GraphQL.",
  },
  "imbraforte-blindados": {
    summary: "Security device controls.",
    context: "The app lets users control and manage safes and locks from their phones and decide who can access them, including guests.",
    contribution: "I started the mobile app and worked on its interfaces and backend integration. I worked on safe and lock controls, Bluetooth connectivity, device setup, and access and guest management.",
  },
  jugasa: {
    summary: "After-sales service and vehicle maintenance.",
    context: "The app covers after-sales service for car owners. Customers can check their vehicles, track maintenance, look up parts and read news. Points earned in the loyalty program can be redeemed for parts and services.",
    contribution: "I started the mobile app and worked on its interfaces and backend integration, including the area where customers check their vehicles.",
  },
  polipet: {
    summary: "Shop for pet supplies on mobile.",
    context: "The Polipet app lets shoppers browse a catalog of pet supplies and place orders on their phones.",
    contribution: "I maintained and improved the app. I fixed bugs, mostly visual ones, built screens and navigation flows, and adjusted GraphQL queries. I also prepared screens for Black Friday and worked on refactoring, migrations and dependency updates.",
  },
  "darwin-saude": {
    summary: "Health records on phones and tablets.",
    context: "Darwin brings together data from different medical record systems. Patients can view test results, prescriptions and vaccination records in one app.",
    contribution: "I started the app and built the interfaces for its first version. I worked on sending and receiving prescriptions, medical reports, test results and patient health tracking, as well as doctor search and viewing and confirming appointments. Between 2022 and 2023, I also maintained and improved these features.",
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
