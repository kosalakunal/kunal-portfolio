// All portfolio content lives here. Edit this file to update the site.
// Links left as "" are hidden automatically, so you never ship a dead link.

export const profile = {
  first: "KUNAL",
  last: "KOSALA",
  role: "Software Engineer: React, Next.js & Power Platform",
  intro: [
    "I build accessible web apps and ",
    ["Power Apps", "Power Pages", "React", "Next.js"],
    " solutions for healthcare and aviation. I led a React 16 to Next.js migration and now build provider portals at ",
    ["Infinite Computer Solutions"],
  ],
  location: "Hyderabad, India",
  email: "kosalakunal538@gmail.com",
  resume: "/Kunal_Kosala_Resume.pdf", // put the PDF in the /public folder
    links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/kunalkosala" },
    { name: "GitHub", url: "https://github.com/kosalakunal" },
    { name: "Email", url: "mailto:kosalakunal538@gmail.com" },
  ],
};

// Add real numbers here when you have them (load-time gain, hours saved, etc.).
export const stats = [
  { big: "3+", unit: "years", text: "building web apps and low-code solutions in production" },
  { big: "3", unit: "projects", text: "delivered for healthcare and aviation clients" },
  { big: "25", unit: "engineers", text: "in the largest team I have worked in (BarrelFuel)" },
  { big: "2×", unit: "Employee of the Month", text: "plus a Spark Award three months in a row" },
];

export const experience = {
  company: "Infinite Computer Solutions",
  title: "Software Engineer",
  period: "Aug 2023 – Present",
  place: "Hyderabad, India",
};

export const work = [
  {
    title: "CMDs Provider Portal",
    role: "Power Platform Developer",
    period: "Mar 2026 – Present",
    desc: "A provider-facing portal where providers manage their data securely, built on the Microsoft Power Platform.",
    highlights: [
      "Built the portal with Power Pages, Power Apps and Model-driven apps.",
      "Automated provider data processing with Power Automate to cut manual work.",
      "Turned business requirements into Dataverse data models and low-code components.",
      "Customised the Power Pages UI for accessibility and responsiveness on every device.",
    ],
    tags: ["Power Pages", "Power Apps", "Power Automate", "Dataverse"],
  },
  {
    title: "MS SSP (Conduent)",
    role: "UI/UX Developer, team of 10",
    period: "Nov 2023 – Mar 2026",
    desc: "A large healthcare web application. I led its frontend migration and owned several core modules.",
    highlights: [
      "Led the migration from React 16 to React 18, then to Next.js with server-side rendering, improving page load times and maintainability.",
      "Improved accessibility across the app, aligning components with WCAG best practices.",
      "Built authentication and session management for more secure, reliable user sessions.",
      "Built a PDF generation module that reduced manual reporting effort.",
      "Optimised MySQL and SQL Server queries for complex healthcare data workflows.",
      "Mentored new team members, cutting their ramp-up time.",
    ],
    tags: ["React", "Next.js", "Redux", "WCAG", "MySQL", "SQL Server"],
  },
  {
    title: "BarrelFuel Platform",
    role: "UI/UX Developer, team of 25",
    period: "Jan 2025 – Mar 2025",
    desc: "A large aviation platform where I owned the frontend architecture.",
    highlights: [
      "Designed the frontend as modular, reusable React components.",
      "Integrated the UI with backend services through REST APIs.",
      "Shipped features and fixes alongside QA, design and backend teams.",
    ],
    tags: ["React", "REST APIs", "Aviation"],
  },
];

export const expertise = [
  { group: "Power Platform", items: ["Power Apps", "Power Automate", "Power Pages", "Model-driven Apps", "Dataverse"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Redux", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { group: "Backend & Data", items: ["Node.js", "REST APIs", "MySQL", "SQL Server"] },
  { group: "Ways of working", items: ["Agile & Scrum", "Git & GitHub", "Azure DevOps", "Mentoring"] },
];

export const wins = [
  "Led the React to Next.js migration, reducing load times and improving scalability.",
  "Built a PDF generation feature that cut manual reporting effort.",
  "Mentored and onboarded new engineers, shortening their ramp-up time.",
  "Employee of the Month twice, and a Spark Award three months in a row.",
];

export const education = [
  { title: "B.Tech, Computer Science", school: "Sphoorthy Engineering College, JNTU Hyderabad", year: "2023" },
  { title: "Intermediate (12th grade)", school: "Sri Chaitanya Junior Kalasala", year: "2019" },
  { title: "SSC (10th grade)", school: "Brilliant Grammar High School", year: "2017" },
];
