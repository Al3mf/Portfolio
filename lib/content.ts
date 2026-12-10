// -----------------------------------------------------------------------------
// Portfolio content. Edit this file to update the site — nothing else required.
// -----------------------------------------------------------------------------

export const profile = {
  name: "Alejandro Melo Flores",
  role: "QA Engineer",
  tagline: "QA Engineer · CS & Systems Engineering Student",
  location: "San Luis Potosí, Mexico",
  email: "alejandro.meloflores@gmail.com",
  github: "https://github.com/Al3mf",
  linkedin: "https://www.linkedin.com/in/alejandro-melo-flores/",
  // Drop a photo at /public/avatar.jpg to show it in the hero. Leave as null for none.
  avatar: null as string | null,
  cv: "/Alejandro_Melo_CV.pdf",
  bio: "Systems Engineering and Applied Computer Science student with 3+ years of professional experience as a Quality Assurance Engineer for international web and mobile teams. I care about problem-solving, continuous learning, and shipping software people can trust — hands-on with Python, TypeScript, and C across logistics and video games. I use AI tools to accelerate test automation, and build machine-learning projects with Python and OpenCV.",
};

// Grouped the way the CV lists skills: a category, then optional proficiency
// bands (Intermediate / Basic). Omit `level` for a flat list.
export type StackBand = { level?: string; items: string[] };
export type StackGroup = { label: string; bands: StackBand[] };

export const stack: StackGroup[] = [
  {
    label: "Programming Languages",
    bands: [
      { items: ["Python", "TypeScript", "C", "SQL"] },
      { level: "Basic", items: ["C#"] },
    ],
  },
  {
    label: "Testing & Automation",
    bands: [{ items: ["Playwright", "Postman", "Swagger UI", "Jenkins"] }],
  },
  {
    label: "Linux",
    bands: [{ items: ["Ubuntu", "Kali Linux"] }],
  },
  {
    label: "Cloud & Version Control",
    bands: [{ items: ["AWS", "Azure", "Git"] }],
  },
  {
    label: "Databases",
    bands: [{ items: ["SQL Server", "PostgreSQL", "MongoDB"] }],
  },
  {
    label: "Collaboration",
    bands: [{ items: ["Jira", "Confluence"] }],
  },
  {
    label: "AI & Machine Learning",
    bands: [{ items: ["Cursor", "Claude", "GitHub Copilot", "OpenCV"] }],
  },
];

export type Job = {
  company: string;
  title: string;
  period: string;
  location: string;
  type?: string;
  highlights: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Shipwell",
    title: "Quality Assurance Engineer",
    period: "Jan 2024 – Jul 2026",
    location: "Remote, Mexico",
    highlights: [
      "Executed 150+ test cases per sprint across shipment, tracking, scheduling and transportation workflows, increasing regression coverage by 20%.",
      "Validated REST APIs, webhooks and integrations with Postman and Swagger UI, reducing API production defects by 15%.",
      "Built Playwright (TypeScript) test scripts with AI assistants (Cursor, Copilot), cutting test authoring time by 30%.",
      "Partnered with engineering and product to validate fixes and release readiness, reducing release-blocking defects by 10%.",
      "Refined user stories in grooming sessions with product and engineering, reducing requirement-related rework by 15%.",
      "Designed an onboarding guide for new QA hires, shortening their ramp-up time by about 20%.",
    ],
    // the CV no longer lists a stack per job: these are the tools its bullets name
    stack: ["Playwright", "TypeScript", "Postman", "Swagger UI", "REST API", "Cursor", "GitHub Copilot"],
  },
  {
    company: "Blizzard Entertainment",
    title: "Quality Assurance Engineer",
    type: "Internship",
    period: "Aug 2024 – Jan 2025",
    location: "",
    highlights: [
      "Performed functional, exploratory and regression testing on Jenkins builds, finding 20 defects per cycle before release.",
      "Documented defects with clear reproduction steps and evidence, lowering the defect reopen rate by 10%.",
    ],
    stack: ["Jenkins"],
  },
  {
    company: "Total Quality Logistics",
    title: "Quality Assurance Engineer",
    period: "Jan 2022 – Dec 2023",
    location: "",
    highlights: [
      "Executed 100+ test cases per release cycle for logistics and transportation workflows, covering 70% of critical business flows.",
      "Automated 45 regression test cases with Playwright (Python), reducing manual regression effort by 25%.",
      "Designed test scenarios and validated fixes against acceptance criteria, reducing defect leakage to production by 15%.",
    ],
    stack: ["Playwright", "Python"],
  },
];

export type ProjectPreview =
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "pipeline"; steps: { title: string; detail: string }[] };

export type Project = {
  name: string;
  /** one line under the title, card and modal */
  tagline: string;
  /** card body */
  blurb: string;
  /** modal: what was built and what it achieved — taken from the CV */
  highlights: string[];
  /** modal: how it works — taken from the repo's README and code */
  notes?: string[];
  stack: string[];
  href?: string;
  preview?: ProjectPreview;
  team?: { name: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Complexity Discord Bot",
    tagline: "Tournament management for a 2,000+ player Brawl Stars community",
    blurb:
      "Self-hosted Discord bot integrating the Discord and Supercell APIs to automate registration and tournament management. Slash commands and rank/region classification cut manual setup time by about 40%; match statistics and participant comparisons cut admin review time by 30%.",
    highlights: [
      "Built a self-hosted bot that automates registration and tournament management for a community of 2,000+ players.",
      "Implemented slash commands and rank/region classification, cutting manual tournament setup time by about 40%.",
      "Developed match statistics and participant comparisons backed by SQLite, reducing admin review time by 30%.",
    ],
    notes: [
      "Match cards like the one above are drawn server-side with @napi-rs/canvas: per-player kills, deaths, damage, healing, gadgets, supers and ping, around the map that was played.",
      "Participant comparison reads tournament spreadsheets, so organisers can check a roster against registered profiles in one step.",
      "One independent install per Discord server — its own bot token, API key and SQLite database. Nothing is shared with the author or with other servers, and the bot ignores interactions from any server but its own.",
    ],
    stack: ["Node.js", "discord.js", "Supercell API", "SQLite"],
    href: "https://github.com/Al3mf/complexity-discord-bot",
    preview: {
      kind: "image",
      src: "/projects/discord-bot-preview.png",
      alt: "Match statistics card generated by the bot: a 2–1 Gem Grab set on Hard Rock Mine, with kills, deaths, damage, healing and ping for each of the six players.",
      width: 1200,
      height: 720,
    },
  },
  {
    name: "AI Facial Recognition Access Control",
    tagline: "Local face authentication with Haar Cascade detection and LBPH recognition",
    blurb:
      "Four-person prototype for facial-recognition access control using Haar Cascade detection and LBPH recognition, reaching 85% authorization accuracy across test profiles. Built the full capture–train–recognize pipeline with real-time pass/fail feedback.",
    highlights: [
      "Collaborated with a 4-person team to build a facial recognition access-control prototype using Haar Cascade detection and LBPH recognition, reaching 85% authorization accuracy across test profiles.",
      "Implemented the full capture–train–recognize pipeline, training the model with 50+ facial images per profile and delivering real-time pass/fail feedback.",
    ],
    notes: [
      "Runs entirely on the local machine: the dataset, the trained model and the label map never leave it.",
    ],
    stack: ["Python", "OpenCV"],
    href: "https://github.com/Al3mf/ai-face-id",
    preview: {
      kind: "pipeline",
      steps: [
        {
          title: "Capture",
          detail: "Webcam frames, faces located with a Haar Cascade, saved per profile.",
        },
        {
          title: "Train",
          detail: "An LBPH recognizer is trained on every profile and saved to disk.",
        },
        {
          title: "Recognize",
          detail: "Live feed — green when access is granted, red when it is denied.",
        },
      ],
    },
    team: [
      { name: "Alejandro Melo", href: "https://github.com/Al3mf" },
      { name: "Montse Sanchez", href: "https://github.com/sanchezmontse" },
      { name: "Rodolfo Monreal", href: "https://github.com/Rodo3118" },
      { name: "Sergio Barajas", href: "https://github.com/barajasequationz" },
    ],
  },
];

export type School = {
  school: string;
  short: string; // monogram shown as the school's mark
  program: string;
  location: string;
  period: string;
  /** official site */
  website: string;
  /** street address of the campus attended, as the school publishes it */
  campus: string;
  /** [lat, lng] of that campus, from OpenStreetMap */
  coords: [number, number];
};

export const education: School[] = [
  {
    school: "City University of Seattle",
    short: "CityU",
    program: "B.S. in Applied Computer Science",
    location: "Seattle, WA",
    period: "Expected Jul 2028",
    website: "https://www.cityu.edu",
    campus: "521 Wall St, Seattle, WA 98121",
    coords: [47.61771, -122.34446],
  },
  {
    school: "Universidad Autónoma de San Luis Potosí",
    short: "UASLP",
    program: "Bachelor's in Systems Engineering",
    location: "San Luis Potosí, Mexico",
    period: "Expected Jul 2028",
    website: "https://www.uaslp.mx",
    campus: "Facultad de Ingeniería · Av. Dr. Manuel Nava 8, Zona Universitaria Poniente, 78290",
    coords: [22.14444, -101.01643],
  },
  {
    school: "Universidad de Monterrey",
    short: "UDEM",
    program: "Samsung Innovation Campus 2026: AI and Leadership",
    location: "Nuevo León, Mexico",
    period: "Expected Feb 2027",
    website: "https://www.udem.edu.mx",
    campus: "Av. Ignacio Morones Prieto 4500 Pte., San Pedro Garza García, 66238",
    coords: [25.66051, -100.4211],
  },
];

export type Activity = { title: string; org: string; period: string; detail: string };

export const activities: Activity[] = [
  {
    title: "Social Media Ambassador",
    org: "CityU International — City University of Seattle",
    period: "Summer 2026",
    detail:
      "Created content for CityU International's official Instagram, including student interviews, travel photography and coverage of summer activities in Seattle.",
  },
];

export type Certification = { name: string; issuer: string; date: string };

export const certifications: Certification[] = [
  { name: "NASA Open Science 101", issuer: "NASA", date: "Nov 2026" },
  { name: "NASA Open Science Essentials", issuer: "NASA", date: "Nov 2026" },
];

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Test Automation",
  "Software Quality",
  "Competitive Gaming",
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Advanced" },
  { name: "Korean", level: "Basic" },
];
