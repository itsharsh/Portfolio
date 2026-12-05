export const personalData = {
  // Architectural Patterns / Mockups for the "Featured Projects" visual
  architecturePatterns: [
    {
      title: "Cost-Optimized Identity Architecture",
      role: "Full-stack Software Engineer",
      summary: "Refactored legacy IAM service into JWT-based RBAC, reducing system-wide traffic by 25% and decommissioning redundant microservices.",
      category: "Systems",
      type: "code",
      content: `// Client-Side JWT Validation Strategy (RBAC)\nconst validateAccess = (token) => {\n  const { permissions } = decode(token);\n  return permissions.includes('system:write');\n};`,
      tags: ["AUTH0", "IAM", "JWT", "COST-OPTIMIZATION"]
    },
    {
      title: "Scaled Auth Strategy",
      summary: "Unified authentication experience for multi-brand ecosystem using Auth0 Universal Login and Passwordless flows.",
      category: "Systems",
      type: "visualization",
      tags: ["AUTH0", "PASSWORDLESS", "PHASED-DEPLOYMENT"]
    }
  ],

  // Extra projects user mentioned they are working on, to show in Projects grid until GitConnected is updated
  pendingProjects: [
    // Repos below are private, so no githubUrl: the card shows Live Demo only.
    {
      name: "Paisify",
      summary: "India-first personal finance app that brings four apps into one: Track (accounts, budgets, SMS and statement capture with duplicate-free auto-merge), Split (groups, trips, UPI settle-up), Plan (income allocation, sinking funds, FI gap) and Wealth. Offline-first with on-device sync, money stored as integer paise, all business logic in a shared, unit-tested core.",
      category: "Systems",
      website: "https://paisify.itsharsh.com",
      languages: ["REACT NATIVE", "EXPO", "TYPESCRIPT", "NODE.JS", "POSTGRESQL", "POWERSYNC"]
    },
    {
      name: "Mangal Aayojan",
      summary: "India-first wedding planning app: guest lists per function (Haldi, Mehendi, Sangeet, Wedding, Reception), one-tap personal WhatsApp invites per household, live replies and headcount, and wedding services in one place. Built for non-tech-savvy families, with all guest and count logic in a fully tested core package.",
      category: "Frontend",
      website: "https://mangal-aayojan.itsharsh.com",
      languages: ["REACT", "TYPESCRIPT", "ESBUILD", "NODE.JS"]
    },
    {
      name: "Kulnama",
      summary: "India-first family directory: an org-chart view of your family showing how each relative is related to you in Hindi and English (Chacha, Bua, Mama, Mausi), profile cards, and reminders for birthdays and anniversaries. One web and phone codebase, driven by a single tested relation engine.",
      category: "Frontend",
      website: "https://kulnama.itsharsh.com",
      languages: ["REACT NATIVE", "EXPO ROUTER", "REACT NATIVE WEB", "TYPESCRIPT"]
    },
    {
      name: "Rent Management Android App",
      summary: "A comprehensive rent management application for Android. Features include automated reminders, payment tracking, and multi-property management.",
      category: "Frontend",
      githubUrl: "#",
      languages: ["REACT NATIVE", "ANDROID", "TYPESCRIPT"]
    },
    {
      name: "Insta-Follow-Unfollow",
      summary: "An automated script and utility tool for managing Instagram follower/following ratios safely while bypassing rate limits.",
      category: "Backend",
      githubUrl: "#",
      languages: ["PYTHON", "AUTOMATION", "SELENIUM"]
    }
  ],

  // Extra metadata for grouping skills visually (Eye-catchy grouping)
  skillsExtra: {
    "Identity & Access": ["Auth0", "JWT", "RBAC", "Passwordless Auth", "Universal Login", "SAML/OIDC"],
    "Backend & Systems": ["Golang", "Node.js", "Python", "Microservices Consolidation", "PostgreSQL", "Redis"],
    "Architecture & DevOps": ["System Decommissioning", "Cost Optimization", "Phased Deployment", "CI/CD", "Docker", "Kubernetes"]
  }
};
