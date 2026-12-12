export type NavigationItem = {
  readonly label: string;
  readonly href: `#${string}`;
};

export type ProjectLink = {
  readonly label: "Repository" | "Live site" | "Demo";
  readonly href: `https://${string}`;
};

export type Project = {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly period?: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly links: readonly ProjectLink[];
};

export type CapabilityGroup = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
};

export type ExperienceEntry = {
  readonly role: string;
  readonly company: string;
  readonly contactName: string;
  readonly period: string;
  readonly location: string;
  readonly summary: string;
};

export type EducationEntry = {
  readonly degree: string;
  readonly institution: string;
  readonly institutionUrl?: `https://${string}`;
  readonly period: string;
  readonly location?: string;
  readonly result: string;
};

export type CredentialKind = "Internship" | "Certificate" | "Recommendation";

export type Credential = {
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly kind: CredentialKind;
  readonly description: string;
  readonly href?: `https://${string}`;
  readonly linkLabel?: string;
};

export type ResearchEntry = {
  readonly title: string;
  readonly authors: string;
  readonly paperUrl: `https://${string}`;
};

export const personal = {
  name: "Tasnim Munawar Rafee",
  initials: "TMR",
  title: "Full-Stack Software Engineer",
  location: "Dhaka, Bangladesh",
  currentPosition: "IT and Business Consultant and Software Developer at Mercy General Hospital",
  summary:
    "Dedicated novice in computer science and engineering, possessing a moderate proficiency in programming and development tools, along with a basic understanding of data science and machine learning. Competent in a variety of abilities ranging from fundamental to intermediate. Eager to learn and adapt new skills, with a recognized moderate level of critical thinking, logical reasoning and problem-solving skillset.",
  portraitPath: "/Tasnim-Munawar-Rafee.jpg",
  email: "tasnimmunawarrafee@gmail.com",
  emailHref: "mailto:tasnimmunawarrafee@gmail.com",
  phone: "+880 1744 127891",
  phoneHref: "tel:+8801744127891",
  githubUrl: "https://github.com/Rafee104104",
  linkedinUrl: "https://www.linkedin.com/in/tasnim-munawar-rafee/",
  youtubeUrl: "https://www.youtube.com/@TasnimMunawarRafee",
  siteUrl: "https://www.rafeeportfolio.com",
} as const;

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Profile", href: "#profile" },
  { label: "References", href: "#references" },
  { label: "Contact", href: "#contact" },
] as const satisfies readonly NavigationItem[];

export const references = [
  {
    name: "Md Asadullah",
    role: "Managing Director",
    organization: "Beta Solution",
    email: "asadullah.db@gmail.com",
    phone: "01839959080",
    phoneHref: "tel:+8801839959080",
  },
  {
    name: "Shamsul Alam",
    role: "Chief Executive Officer",
    organization: "DeshIT_BD",
    email: "info@deshit-bd.com",
    phone: "+8801537570379",
    phoneHref: "tel:+8801537570379",
  },
  {
    name: "Dr. Enamul Haque",
    role: "Managing Director",
    organization: "Mercy General Hospital D.Lab & Consultation Centre",
    email: "eh4700834@gmail.com",
    phone: "+8801331283123",
    phoneHref: "tel:+8801331283123",
  },
  {
    name: "Hannan Satopay",
    role: "Chief Executive Officer",
    organization: "Meta Craftlab",
    email: "hannan@craftlab.ai",
    phone: "+919969297408",
    phoneHref: "tel:+919969297408",
  },
  {
    name: "Dr. Kazi A. Kalpoma",
    role: "Professor",
    organization: "Ahsanullah University of Science and Technology",
    email: "kalpoma@aust.edu",
    phone: "+8801819127854",
    phoneHref: "tel:+8801819127854",
  },
] as const;

export const projects = [
  {
    slug: "fingerprint-data-transporter",
    title: "Fingerprint Data Transporter",
    category: "Device and database integration",
    description:
      "Receives fingerprint records from ZKT devices and exports them to Oracle through desktop and background-service workflows.",
    technologies: [".NET Core", "C#", "Windows Forms", "Worker Service", "Oracle"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/Rafee104104/FingerPrint__32Bit_Production_Complete",
      },
      { label: "Demo", href: "https://youtu.be/0_pHG7Fchbo" },
    ],
  },
  {
    slug: "beta-solution-website",
    title: "Beta Solution Website",
    category: "Business website",
    description:
      "Business website with an Oracle-backed, Zod-validated contact form; Hostinger DNS and Vercel CI/CD deployment.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Oracle PL/SQL", "Zod"],
    links: [{ label: "Live site", href: "https://www.betasolutionbd.com/" }],
  },
  {
    slug: "mercy-general-hospital",
    title: "Mercy General Hospital",
    category: "Healthcare website",
    description:
      "Responsive hospital website presenting services, facility details, contacts, and location access.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Repository", href: "https://github.com/Rafee104104/MercyGeneralHospital" },
      { label: "Live site", href: "https://mercy-general-hospital.vercel.app/" },
    ],
  },
  {
    slug: "quick-notes",
    title: "Quick Notes",
    category: "Productivity application",
    description:
      "Everyday note-taking application with local data handling and a clean responsive interface.",
    technologies: ["Svelte", "IndexedDB", "Prisma ORM", "Tailwind CSS"],
    links: [
      { label: "Repository", href: "https://github.com/Rafee104104/Quick_Notes" },
      { label: "Demo", href: "https://fs.blabigo.org/s/3hSTK293" },
    ],
  },
  {
    slug: "photopia",
    title: "Photopia",
    category: "Photo-sharing application",
    description:
      "Photo-sharing application where users publish filtered images with accompanying text.",
    technologies: ["SvelteKit", "Prisma ORM", "Tailwind CSS", "HTML5"],
    links: [
      { label: "Repository", href: "https://github.com/Rafee104104/Photopia" },
      { label: "Demo", href: "https://fs.blabigo.org/s/rHl1AhbB" },
    ],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    category: "Professional portfolio",
    description:
      "Personal portfolio presenting software projects, technical skills, and professional background.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Repository", href: "https://github.com/Rafee104104/portfolio-app" },
      { label: "Live site", href: "https://portfolio-app-lac-seven.vercel.app/" },
    ],
  },
  {
    slug: "kurcy-tua-portfolio",
    title: "KurcyTuaPortfolio",
    category: "Client portfolio",
    period: "November 2026 – November 2026",
    description: "Built a portfolio website for a local client using the Next.js App Router.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Repository", href: "https://github.com/Rafee104104/KurcyTua_Portfolio" },
      { label: "Live site", href: "https://kurcytuaportfolio-rouge.vercel.app" },
    ],
  },
] as const satisfies readonly Project[];

export const capabilityGroups = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive, component-driven interfaces across modern React and Svelte ecosystems.",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Svelte",
      "SvelteKit",
      "Tailwind CSS",
      "Bootstrap",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side and business application development across .NET, PHP, and JavaScript runtimes.",
    items: ["C#", ".NET Core", "ASP.NET Core", "PHP", "Laravel", "Node.js", "Java", "Django"],
  },
  {
    id: "data-integration",
    title: "Data and integration",
    description: "Relational data work and practical integrations between business systems, databases, and devices.",
    items: [
      "Oracle PL/SQL",
      "Oracle APEX",
      "Oracle Forms 6i",
      "SQL Server",
      "SQLite",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "ZKT device integration",
    ],
  },
  {
    id: "delivery-foundations",
    title: "Delivery and foundations",
    description: "Version control, API testing, validation, deployment, and foundational programming.",
    items: ["Git", "GitHub", "Postman", "Vercel", "Netlify", "CI/CD", "Zod", "C", "C++", "Python"],
  },
] as const satisfies readonly CapabilityGroup[];

export const experience = [
  {
    role: "IT and Business Consultant and Software Developer",
    company: "Mercy General Hospital D.Lab & Consultation Centre",
    contactName: "Dr. Enamul Haque",
    period: "August 2026 – Present",
    location: "Shyampur, Jurain, Dhaka 1204",
    summary:
      "Consultation to the staff of Hospital 3rd party and developed software application and hardware support. Communication with patient, doctors and staff for proper business management proper counselling. Creating Company Website using Next.js, Typescript, Tailwind CSS etc and deploying and managing it. Managing Facebook page of the hospital. Creating and managing hospital google map location. AI generated content creation. Make a fingerprint device data transporter app and developed a software that can export the data on our third party software.",
  },
  {
    role: "Full Stack Develper and Software Support",
    company: "Beta Soluition",
    contactName: "Md Asadullah",
    period: "May 2026 – August 2026",
    location: "8/1 Hazi Badshah Mia Rd, Matuail, Demra, Dhaka 1362, Bangladesh.",
    summary:
      "Full Stack Developer and Support Engineer with hands-on experience building and supporting enterprise software solutions. Skilled in .NET Core, Oracle PL/SQL, and C#, with a strong background in developing integrated modules, database-driven applications created by Oracle PL/SQL, Oracle Forms 6i existing in company softwares. Extracting data from machines and importing it to company database using .Net Core and C#. Developing Company Website using Next.js, Typescript, Tailwind CSS, Node.js, React.js etc.",
  },
  {
    role: "Backend Software Engineer Intern",
    company: "DeshIT_BD",
    contactName: "Shamsul Alam",
    period: "January 2026 – April 2026",
    location: "House D, 36 Zakir Hossain Road, Dhaka 1205",
    summary:
      "Laravel Web Development Intern role, responsibilities are deliver PHP Laravel tasks on time with clean, efficient, and scalable code following best practices. Communicate regularly with the team, attend meetings punctually, and share progress or blockers. Collaborate with developers, managers, and QA, follow coding standards, and proactively improve performance, security, and overall system quality.",
  },
  {
    role: "IT Support Engineer and Web Developer",
    company: "Mercy General Hospital D.Lab & Consultation Centre",
    contactName: "Dr. Enamul Haque",
    period: "01/08/2024 – December 2025",
    location: "Shyampur, Jurain, Dhaka 1204",
    summary:
      "Worked as a IT Support Engineer and Web Developer on the hospital 3rd party and self developed software application and hardware support. Communication with patient and others for proper management of the software support. Creating Company Website using Next.js, Typescript, Tailwind CSS etc and managing and deploying it. Managing Facebook page of the hospital. Creating and managing hospital google map location. AI generated content creation.",
  },
  {
    role: "Intern Full-Stack Developer",
    company: "Meta Craftlab",
    contactName: "Hannan Satopay",
    period: "01/06/2024 – 12/07/2024",
    location: "Mumbai, India",
    summary:
      "Developed web applications using Svelte.js and Svelte Kit, optimized speed and efficiency. Leveraged Postman for thorough API testing and integration for seamless data interchange. I ensured data accuracy and consistency in database management tasks with SQL Lite using Prisma.",
  },
] as const satisfies readonly ExperienceEntry[];

export const education = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Ahsanullah University of Science and Technology",
    period: "2020–2024",
    result: "CGPA 3.005 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate in Science",
    institution: "Kabi Nazrul Government College",
    period: "2017–2019",
    result: "GPA 4.42 / 5.00",
  },
  {
    degree: "Dakhil (Equivalent S.S.C.) in Science",
    institution: "Tamirul Millat Kamil Madrasah",
    institutionUrl: "https://tamirulmillat.com/",
    period: "2015 – 2017",
    location: "Dhaka, Bangladesh",
    result: "GPA: 5.00 (Out of 5.00)",
  },
] as const satisfies readonly EducationEntry[];

export const credentials = [
  {
    title: "Backend Developer Internship",
    issuer: "DeshIT-BD",
    year: "2026",
    kind: "Internship",
    description: "Three-month backend development internship focused on PHP and Laravel.",
    href: "https://drive.google.com/file/d/1s21X1nMUumJQyMUqQUxWTiKswIORXMrF/view?usp=sharing",
    linkLabel: "Verify credential",
  },
  {
    title: "Summer Internship Program",
    issuer: "Meta Craftlab",
    year: "2024",
    kind: "Internship",
    description: "Full-stack development internship program covering product delivery and team collaboration.",
  },
  {
    title: "Letter of Recommendation",
    issuer: "Meta Craftlab",
    year: "2024",
    kind: "Recommendation",
    description: "Recommendation issued following the 2024 full-stack development internship.",
  },
  {
    title: "Mastering Svelte Fundamentals",
    issuer: "Meta Craftlab",
    year: "2024",
    kind: "Certificate",
    description: "Credential covering dynamic, responsive application development with Svelte and Tailwind CSS.",
    href: "https://verify.netcredential.com/q6a4VAd2Ts",
  },
  {
    title: "Mastering SvelteKit Fundamentals",
    issuer: "Meta Craftlab",
    year: "2024",
    kind: "Certificate",
    description: "Credential covering full-stack SvelteKit applications and database integration with Prisma ORM.",
    href: "https://verify.netcredential.com/q6a4djVmUW",
  },
] as const satisfies readonly Credential[];

export const research = [
  {
    title: "A Comprehensive Study on Bengali Music Genre Classification Utilizing Ensemble Approach",
    authors: "Mohammad Tanveer Shams, Syeda Farhana Ali, et al.",
    paperUrl: "https://drive.google.com/file/d/1vaZmrn9zler5KOm3Hcf3QrS1bYs_pjHZ/view?usp=sharing",
  },
] as const satisfies readonly ResearchEntry[];

export const strengths = [
  "Teamwork",
  "Time management",
  "Problem-solving",
  "Work ethic",
  "Critical thinking",
  "Creativity",
  "Adaptability",
  "Logical reasoning",
  "Communication",
] as const;

export const languages = ["Bengali (native)", "English"] as const;
