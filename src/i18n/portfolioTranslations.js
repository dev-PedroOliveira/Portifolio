export const portfolioTranslations = {
  en: {
    profile: {
      headline:
        "Building interfaces, automations and products that solve real problems.",
      summary:
        "Software engineer with experience in building scalable web applications and AI-powered automation systems. I work with React, TypeScript, Node.js, APIs and AI-driven workflows.",
      location: "Rio de Janeiro, Brazil",
    },
    experiences: {
      "luma-health": {
        role: "Intern",
        employmentType: "Internship",
        period: "Jul 2026 — Present",
        duration: "6 months",
        location: "Remote",
        technologies: ["AI", "Automation", "Workflows", "Integrations"],
        summary:
          "Part of the engineering team, supporting the development of AI workflows and automation solutions to improve healthcare operations and patient experience.",
        details: [
          [
            "AI workflows",
            "I support the development of AI-based workflows and automated agents, focusing on operational efficiency and scalability."
          ],
          [
            "Solutions for the business",
            "I assist in implementing technical solutions, with product improvements and customizations based on business needs."
          ],
          [
            "Integrations",
            "I take part in system integrations, troubleshooting and the continuous improvement of automation pipelines."
          ],
          [
            "Documentation",
            "I document workflows and technical processes to share knowledge, working with engineers and other teams."
          ]
        ],
        highlights: [
          "Support the development of AI-based workflows and automated agents, focusing on operational efficiency and scalability.",
          "Assist in the implementation of technical solutions, contributing to product improvements and customizations based on business needs.",
          "Participate in system integrations, troubleshooting and continuous improvement of automation pipelines.",
          "Document workflows and technical processes, collaborating with engineers and cross-functional teams.",
        ],
      },
      membrus: {
        role: "Co-Founder | Front-End Engineer",
        employmentType: "Self-employed",
        period: "Jan 2026 — Present",
        duration: "1 year",
        location: "Rio de Janeiro, Brazil · Remote",
        summary:
          "Co-founded a B2B SaaS platform that helps churches digitize member management, replacing manual processes with a centralized and scalable web application.",
        details: [
          [
            "Interface",
            "Dashboards, admin screens, reusable components and complex forms with React Hook Form and Zod."
          ],
          [
            "Features",
            "Member registration, membership requests, church administration and communication flows."
          ],
          [
            "API and data",
            "NestJS back end with JWT and Passport, multi-tenant architecture with Prisma ORM, files on AWS S3 and email through Resend."
          ],
          [
            "Product",
            "I take part in product and UX decisions and in evolving the design system."
          ]
        ],
        highlights: [
          "Dashboards, administrative interfaces, reusable components and complex forms with React 19, TypeScript, React Hook Form and Zod.",
          "NestJS backend with modular APIs, JWT/Passport authentication and data validation.",
          "Multi-tenant architecture with Prisma ORM, AWS S3 file storage and transactional email through Resend.",
          "Contributed to product decisions, UX improvements and a consistent design system.",
        ],
      },
      shifting: {
        role: "Software Engineer",
        employmentType: "Part-time",
        period: "Jan 2025 — Mar 2026",
        duration: "1 year 3 months",
        location: "New York, United States · Remote",
        summary:
          "Front-end engineer developing and maintaining web applications with React and TypeScript, responsible for standardizing the styles of a legacy project.",
        details: [
          [
            "Global theme",
            "I built a theme with design tokens that centralized the colors, typography and spacing of a legacy application."
          ],
          [
            "Less duplication",
            "I cut repeated styles with Material UI and Styled Components, making the interface more consistent and easier to maintain."
          ],
          [
            "International phone numbers",
            "I investigated and fixed number validation for several countries, including those that share a calling code."
          ],
          [
            "Interfaces in production",
            "I built and maintained components, fixed bugs and improved the user experience."
          ]
        ],
        highlights: [
          "Implemented a global theme based on design tokens, centralizing colors, typography and spacing across a legacy application.",
          "Reduced duplicated styling and improved UI consistency with Material UI and Styled Components.",
          "Fixed bugs in international phone number validation, including countries that share the same calling code.",
        ],
      },
    },
    projects: {
      "morfos-3d": {
        eyebrow: "Interactive 3D anatomy atlas",
        period: "Dec 2026 — Present",
        summary:
          "An open-source 3D atlas of human anatomy, with five body systems, real-time cut planes, a quiz and an AI tutor.",
        description:
          "A human anatomy atlas for students and healthcare professionals. It works on desktop, tablet and phone, and can be installed for offline use.",
        points: [
          "Five layers: bones, muscles, vessels, nerves and organs.",
          "Real-time cut planes, a dissection lab and a quiz.",
          "An AI tutor that links its answers to structures in the model.",
          "Names in Portuguese, English and Latin."
        ],
        challenge:
          "Turn complex anatomical models into an accessible, fast and useful interface for study across different devices.",
        solution:
          "A React application with Three.js and React Three Fiber, Draco-compressed GLB models loaded on demand, and an AI tutor that links its answers to structures in the 3D model.",
        impact:
          "Five layers (bones, muscles, vessels, nerves and organs), real-time anatomical sections, a dissection lab and quizzes, with terminology in Portuguese, English and Latin.",
        architecture: [
          "React 19 with Vite and Tailwind CSS",
          "Three.js, React Three Fiber and Drei for the 3D scene",
          "GLB models with Draco compression and on-demand loading",
          "Real-time sagittal, coronal and axial section planes",
          "AI tutor with Gemini, via a serverless function and streaming",
          "Installable PWA that works offline",
          "CI with GitHub Actions and unit tests",
        ],
      },
      membrus: {
        eyebrow: "Multi-tenant SaaS",
        period: "Jan 2026 — Present",
        summary:
          "A platform for member management, communication and church administration.",
        description:
          "I co-founded and developed Membrus with my brother. In our first month, we reached paying customers across different regions of Brazil with a product already validated in production.",
        points: [
          "Brings together what used to depend on manual tasks and separate tools.",
          "Member management, communication and church administration.",
          "Multi-tenant application with modular NestJS APIs."
        ],
        challenge:
          "Centralize processes that relied on manual tasks and disconnected tools, creating a simple experience for administrators and members.",
        solution:
          "A multi-tenant web application with React 19 and TypeScript, modular NestJS APIs and Prisma ORM persistence.",
        impact:
          "Paying customers in different regions of Brazil were reached during the first month of operation.",
        architecture: [
          "React 19 + TypeScript with Vite",
          "Material UI, React Query and React Hook Form + Zod",
          "NestJS, Node.js and modular APIs",
          "JWT/Passport, class-validator, Helmet and throttling",
          "Prisma ORM for schema, migrations and consistency",
          "AWS S3 and Resend for files and transactional emails",
        ],
      },
    },
    skills: [
      {
        title: "Languages"
      },
      {
        title: "Front-end"
      },
      {
        title: "Back-end",
        items: [
          "Node.js",
          "NestJS",
          "REST APIs",
          "JWT",
          "Passport",
          "Prisma ORM"
        ]
      },
      {
        title: "AI",
        items: [
          "AI workflows",
          "Automated agents",
          "Google Gemini API"
        ]
      },
      {
        title: "Cloud",
        items: [
          "AWS S3",
          "Vercel",
          "Resend",
          "Docker (basics)"
        ]
      },
      {
        title: "Teamwork",
        items: [
          "Git",
          "GitHub",
          "Code review",
          "GitHub Actions",
          "Figma"
        ]
      }
    ],
    education: [
      {
        degree: "Technologist Degree (CST)",
        field: "Systems Analysis and Development",
        period: "Jan 2026 — Jul 2028",
      },
    ],
  },
};
