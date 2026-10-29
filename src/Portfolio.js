// Edit this file to update your portfolio. Replace the "#" links with your real URLs.
export const profile = {
  first: "KUNAL",
  last: "KOSALA",
  role: "Software Engineer · Power Platform & Web",
  intro: [
    "I build ",
    ["Power Apps", "Power Pages", "React", "Next.js"],
    " solutions for healthcare and aviation, and help teams ship products that are fast, accessible and easy to use. Currently at ",
    ["Infinite Computer Solutions"],
  ],
  email: "kosalakunal538@gmail.com",
  phone: "+91-7382732428",
  resume: "/Kunal_Kosala_Resume.pdf", // put the PDF in the /public folder
    links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/kunalkosala" },
    { name: "GitHub", url: "https://github.com/kosalakunal" },
    { name: "Email", url: "mailto:kosalakunal538@gmail.com" },
  ],
};

export const stats = [
  { big: "3+", unit: "yrs", text: "building web apps and low-code solutions in production" },
  { big: "3", unit: "projects", text: "across healthcare and aviation" },
  { big: "2", unit: "domains", text: "Healthcare at Conduent, Aviation at BarrelFuel" },
{ big: "4×", unit: "awards", text: "3× Employee of the Month and a Spark Award" }, 
];

export const work = [
  {
    title: "CMDs Provider Portal",
    type: "Power Platform",
    period: "Mar 2026 – Present",
    desc: "Provider-facing portal built with Power Pages, Power Apps and Model-driven apps. Power Automate flows cut manual provider data processing.",
    tags: ["Power Pages", "Power Apps", "Power Automate", "Dataverse"],
  },
  {
    title: "MS SSP — Conduent",
    type: "Web App",
    period: "Nov 2023 – Mar 2026",
    desc: "Led the frontend migration from React 16 to React 18 and then Next.js with server-side rendering. Improved WCAG accessibility, built authentication and session management, and shipped a PDF generation module.",
    tags: ["React", "Next.js", "Redux", "MySQL", "SQL Server"],
  },
  {
    title: "BarrelFuel Platform",
    type: "Web App",
    period: "Jan 2025 – Mar 2025",
    desc: "Built the frontend architecture for a large aviation platform with modular React components and REST API integration, inside a 25-person team.",
    tags: ["React", "REST APIs", "Aviation"],
  },
];

export const expertise = [
  { group: "Power Platform", items: ["Power Apps", "Power Automate", "Power Pages", "Model-driven Apps", "Dataverse"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Redux", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { group: "Backend & Data", items: ["Node.js", "REST APIs", "MySQL", "SQL Server"] },
  { group: "Ways of working", items: ["Agile", "Scrum", "Git & GitHub", "Azure DevOps", "Mentoring"] },
];

export const wins = [
  "Led the React to Next.js migration, reducing load times and improving scalability.",
  "Delivered a PDF generation feature that cut manual reporting effort.",
  "Mentored and onboarded new engineers, shortening their ramp-up time.",
  "Employee of the Month three times, and a Spark Award for three months of consistently high performance.",
];
