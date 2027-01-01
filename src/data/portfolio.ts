export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: { label: string; href: string };
  personal?: boolean;
  caseStudy?: {
    problem: string;
    built: string;
    result: string;
    flow: string[];
  };
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  outsystems: string;
  portfolio: string;
  about: string;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: {
    degree: string;
    school: string;
    period: string;
    gpa: string;
  }[];
  languages: string[];
  certifications: string[];
}

// Full years since the first role started (March 2021).
export const yearsOfExperience = Math.floor(
  (Date.now() - Date.UTC(2021, 2, 1)) / (365.25 * 24 * 60 * 60 * 1000)
);

export const portfolioData: PortfolioData = {
  name: "Sudeep Agarwal",
  title: "Full-Stack Developer · AI Integration Specialist",
  email: "sudeepagarwaljhs@gmail.com",
  linkedin: "https://linkedin.com/in/sudeepagarwaljhs",
  github: "https://github.com/sudeepjhs",
  instagram: "https://www.instagram.com/sudeepjhs/",
  outsystems: "https://www.outsystems.com/profile/ud5adepwy1/overview",
  portfolio: "https://www.sudeepagarwal.dev/",
  about: `Full-Stack Developer with ${yearsOfExperience}+ years of experience architecting scalable React, Next.js, and Node.js applications — integrating GPT-4 and agentic AI into production workflows to automate recruitment, operations, and business management.`,

  skills: [
    {
      category: "Frontend",
      skills: [
        "React.js",
        "Next.js",
        "React Native",
        "TypeScript",
        "Chakra UI",
        "Tailwind CSS",
        "Framer Motion",
        "HTML5",
        "CSS3"
      ]
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Prisma ORM",
        "NextAuth.js",
        "ASP.NET",
        ".NET Core",
        "C#",
        "Python",
        "WebSockets"
      ]
    },
    {
      category: "Databases",
      skills: ["MongoDB", "SQLite", "MySQL", "Microsoft SQL Server"]
    },
    {
      category: "State & Data",
      skills: ["Zustand", "React Query (TanStack)", "Zod", "Axios"]
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "AWS (S3, Lambda, SQS, SNS, EventBridge)",
        "GCP",
        "Firebase Cloud Messaging",
        "CI/CD",
        "Git",
        "Agile"
      ]
    },
    {
      category: "Security & AI",
      skills: [
        "GPT-4",
        "Google Gemini",
        "Agentic AI",
        "Generative AI OCR",
        "FIDO2",
        "WebAuthn (Passkeys)",
        "JWT",
        "OAuth2",
        "OIDC",
        "RBAC",
        "JSON Prompting"
      ]
    },
    {
      category: "Low-code & APIs",
      skills: [
        "OutSystems (O11, ODC)",
        "Gmail API",
        "Google Calendar API",
        "Microsoft Graph API"
      ]
    }
  ],

  experience: [
    {
      company: "Valantic LCS",
      role: "Senior Software Developer",
      location: "Indore, India",
      period: "Sep 2023 – Present",
      description: [
        "Built an AI recruitment platform on OutSystems with GPT-4, automating 70% of hiring workflows, including resume parsing, candidate scoring and interview scheduling.",
        "Architected Delivery Control, a mailroom logistics system with real-time parcel tracking, barcode scanning and a digital chain of custody.",
        "Built Lean Expenses (v1 and v2) with offline mobile sync and generative AI OCR for receipts.",
        "Added passkey sign-in to OutSystems 11 and ODC with FIDO2.NET, and moved authentication from OAuth2 to OpenID Connect.",
        "Connected OutSystems to AWS EventBridge, Lambda, S3, SQS and SNS, with Firebase push notifications.",
        "Received the Extra Mile, Everyday Hero, High Flyer, High Five and Top Performer awards."
      ]
    },
    {
      company: "WeP Solutions",
      role: "Software Engineer",
      location: "Bengaluru, India",
      period: "Aug 2021 – Sep 2023",
      description: [
        "Optimized React & Next.js apps, boosting performance by 15% and cutting critical bugs by 25%.",
        "Built Node.js + Microsoft Graph API email automation engine, increasing handling efficiency by 30%.",
        "Designed React.js Contract Management UI with digital workflows and e-signatures, reducing manual effort by 35%."
      ]
    },
    {
      company: "MicroTechnologies",
      role: "Full Stack Developer",
      location: "Remote",
      period: "Mar 2021 – Aug 2021",
      description: [
        "Shipped production-grade SPAs using React and Node.js.",
        "Launched Ride-Lelo real-time taxi app with live driver tracking, achieving 40% faster response time."
      ]
    }
  ],

  projects: [
    {
      title: "AI recruitment platform",
      description:
        "Engineered GPT-4 + OutSystems hiring platform automating resume parsing, candidate scoring, and interview scheduling — cutting manual recruitment effort by 70%.",
      tags: ["GPT-4", "OutSystems", "Gmail API", "Google Calendar API", "OAuth2"],
      caseStudy: {
        problem: "Resume parsing, candidate scoring and interview scheduling took up most of the manual work in hiring.",
        built: "An OutSystems platform that uses GPT-4 to handle those three steps, connected to Gmail and Google Calendar.",
        result: "About 70% of manual recruitment effort automated.",
        flow: ["Resume", "GPT-4 parsing", "Candidate score", "Interview scheduled"]
      }
    },
    {
      title: "BizManage",
      description:
        "Business management platform on web and mobile, covering point of sale, billing, inventory, employees and time tracking.",
      tags: ["Next.js", "React Native", "TypeScript", "Prisma", "MySQL", "Google Gemini", "NextAuth.js", "Firebase FCM"],
      link: { label: "View the mobile app code", href: "https://github.com/sudeepjhs/biz-manage-mobile" },
      caseStudy: {
        problem: "Sales, billing, inventory and employee records need to live in one system, on desktop and on phones.",
        built: "A Next.js platform with role-based access and a Google Gemini chat assistant, and a React Native app for iOS and Android.",
        result: "One JWT-secured REST API serves both the web and mobile apps.",
        flow: ["Web and mobile apps", "JWT sign-in", "REST API", "Prisma"]
      }
    },
    {
      title: "Passwordless sign-in",
      description:
        "Implemented FIDO2.NET with OutSystems to deliver passwordless and MFA authentication via passkeys, eliminating password-based attack vectors.",
      tags: ["FIDO2", "WebAuthn", "OutSystems", ".NET"],
      link: { label: "View on OutSystems Forge", href: "https://www.outsystems.com/forge/component-overview/17872/webauthn-fido2-lib" },
      caseStudy: {
        problem: "Password logins leave an app open to password-based attacks.",
        built: "A FIDO2.NET integration for OutSystems that supports passkeys and multi-factor sign-in, published on OutSystems Forge for other developers.",
        result: "Users can sign in with a passkey, so there is no password to steal.",
        flow: ["Passkey", "WebAuthn", "FIDO2.NET", "OutSystems app"]
      }
    },
    {
      title: "Delivery Control",
      description:
        "Mailroom logistics system that gives every parcel a digital chain of custody, with barcode scanning, real-time tracking through PackageX, and background exports.",
      tags: ["OutSystems", "PackageX API", "WebSockets", "Webhooks", "RBAC", "SSO"]
    },
    {
      title: "Lean Expenses",
      description:
        "Expense reporting platform that reads receipts with generative AI OCR and keeps working offline, syncing between phone and server.",
      tags: ["OutSystems", "Generative AI OCR", "Mobile sync", "OIDC"]
    },
    {
      title: "AWS EventBridge System",
      description:
        "Designed event-driven microservices architecture integrating S3, Lambda, SQS, and SNS with real-time Firebase push notifications.",
      tags: ["AWS", "Lambda", "EventBridge", "SQS", "SNS", "Firebase"]
    },
    {
      title: "Email Automation Engine",
      description:
        "Built rule-based email processing engine with Node.js and Microsoft Graph API, boosting operational handling efficiency by 30%.",
      tags: ["Node.js", "Microsoft Graph API", "REST APIs", "Automation"]
    },
    {
      title: "TublianX Dashboards",
      personal: true,
      description:
        "Delivered pixel-perfect onboarding and community dashboards in Next.js from Figma specs using MVVM architecture.",
      tags: ["Next.js", "TypeScript", "Chakra UI", "MVVM", "Figma"],
      link: { label: "View the code", href: "https://github.com/sudeepjhs/Frontend-Challenge-Tublian" }
    },
    {
      title: "Contract Management UI",
      description:
        "Engineered React.js front-end for digital contract workflows with e-signature integration, reducing manual processing effort by 35%.",
      tags: ["React.js", "TypeScript", "E-Signatures", "Automation"]
    },
    {
      title: "Service Studio Widget Names: Claude Code skill",
      personal: true,
      description:
        "A skill that teaches Claude Code to name every new widget in OutSystems Service Studio by its purpose, so AI-built screens stay easy to read.",
      tags: ["Agent skill", "Claude Code", "OutSystems", "MCP"],
      link: { label: "View the skill", href: "https://github.com/sudeepjhs/servicestudio-widget-names" }
    },
    {
      title: "Live Wallpaper",
      personal: true,
      description:
        "Windows app that runs a web page as the desktop wallpaper and screen saver. It lights up with the beat of Spotify, shows lyrics as they are sung, and pauses itself on battery or behind full-screen apps.",
      tags: ["C#", ".NET", "WebView2", "JavaScript"]
    },
    {
      title: "Invitations",
      personal: true,
      description:
        "Invitation and guest manager that gives each guest a personal link to share on WhatsApp and tracks who is coming. Includes animated themes, music and guest import from Excel.",
      tags: ["Node.js", "MySQL", "JavaScript"]
    },
    {
      title: "Photo Finder",
      personal: true,
      description:
        "Finds every photo of one person in a folder or on an Android phone, and copies them into folders by year and month. Face matching runs entirely on the PC.",
      tags: ["Python", "OpenCV", "SQLite"]
    },
    {
      title: "Project Hub",
      personal: true,
      description:
        "Runs several Node.js apps from a single Python app on shared hosting, each on its own subdomain, with an admin panel to add, restart and check them.",
      tags: ["Python", "Node.js", "cPanel"]
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      school: "Sagar Institute of Science and Technology (RGPV)",
      period: "2018 – 2022",
      gpa: "8.86 / 10.0"
    }
  ],

  languages: ["English (Fluent)", "Hindi (Native)"],

  certifications: [
    "Claude Certified Developer – Foundations (Anthropic)",
    "OutSystems Architecture Specialist (O11 and ODC)",
    "OutSystems Agentic AI Specialist (ODC)",
    "OutSystems Security Specialist (O11 and ODC)",
    "OutSystems Front-end Developer Specialist (O11 and ODC)",
    "OutSystems Mobile Developer Specialist (O11 and ODC)",
    "OutSystems Web Developer Specialist (O11)",
    "OutSystems Associate Developer (O11 and ODC)",
    "OutSystems Associate Reactive and Web Developer",
    "Gen AI Academy and Gen AI Academy 2.0 (Google and Hack2Skill)"
  ]
};
