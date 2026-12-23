export const portfolio = {
  profile: {
    name: "Pedro Oliveira",
    role: "Software Engineer",
    headline: "Construindo interfaces, automações e produtos que resolvem problemas reais.",
    summary:
      "Engenheiro de software com experiência em aplicações web escaláveis e sistemas de automação com IA. Trabalho com React, TypeScript, Node.js, APIs e workflows com IA.",
    location: "Rio de Janeiro, Brasil",
    links: {
      linkedin: "https://www.linkedin.com/in/pedro-oliveira-639110350/",
      github: "https://github.com/dev-PedroOliveira",
      email: "pedropedrao2003@gmail.com",
    },
  },
  experiences: [
    {
      slug: "luma-health",
      company: "Luma Health",
      role: "Estagiário",
      employmentType: "Estágio",
      period: "Jul 2026 — Atual",
      duration: "6 meses",
      location: "Remoto",
      current: true,
      featured: true,
      brandColor: "#FF6600",
      brandText: "#0D1012",
      brandAccent: "#FFC24D",
      brandLogo: "/logos/luma.png",
      pointColor: "#FF9147",
      summary:
        "Parte do time de engenharia, apoiando o desenvolvimento de workflows com IA e soluções de automação para melhorar operações de saúde e a experiência do paciente.",
      highlights: [
        "Apoio ao desenvolvimento de workflows com IA e agentes automatizados, com foco em eficiência e escala.",
        "Apoio na implementação de soluções técnicas, melhorias e customizações do produto conforme as necessidades do negócio.",
        "Participação em integrações entre sistemas, na investigação de falhas e na melhoria contínua dos pipelines de automação.",
        "Documentação de workflows e processos, em colaboração com engenheiros e outros times.",
      ],
      details: [
        [
          "Workflows com IA",
          "Apoio o desenvolvimento de workflows com IA e agentes automatizados, com foco em eficiência operacional e escala."
        ],
        [
          "Soluções para o negócio",
          "Ajudo a implementar soluções técnicas, com melhorias e customizações do produto conforme as necessidades do negócio."
        ],
        [
          "Integrações",
          "Participo de integrações entre sistemas, da investigação de falhas e da melhoria contínua dos pipelines de automação."
        ],
        [
          "Documentação",
          "Documento workflows e processos técnicos para compartilhar conhecimento, junto com engenheiros e outros times."
        ]
      ],
      technologies: ["IA", "Automação", "Workflows", "Integrações"],
    },
    {
      slug: "membrus",
      company: "Membrus",
      role: "Co-Founder | Front-End Engineer",
      employmentType: "Autônomo",
      period: "Jan 2026 — Atual",
      duration: "1 ano",
      location: "Rio de Janeiro, Brasil · Remoto",
      current: true,
      featured: true,
      brandColor: "#529BFF",
      brandText: "#0D1012",
      brandAccent: "#7BC9FF",
      brandLogo: "/logos/membrus.png",
      pointColor: "#74AFFF",
      summary:
        "Cofundei uma plataforma B2B SaaS que ajuda igrejas a digitalizar a gestão de membros, trocando processos manuais por uma aplicação web centralizada e escalável.",
      highlights: [
        "Dashboards, telas administrativas, componentes reutilizáveis e formulários complexos com React 19, TypeScript, React Hook Form e Zod.",
        "Back-end em NestJS, com APIs modulares, autenticação JWT/Passport e validação de dados.",
        "Arquitetura multi-tenant com Prisma ORM, arquivos no AWS S3 e e-mails pelo Resend.",
        "Contribuição para decisões de produto, UX e evolução de um design system.",
      ],
      details: [
        [
          "Interface",
          "Dashboards, telas administrativas, componentes reutilizáveis e formulários complexos com React Hook Form e Zod."
        ],
        [
          "Funcionalidades",
          "Cadastro de membros, pedidos de membresia, administração da igreja e fluxos de comunicação."
        ],
        [
          "API e dados",
          "Back-end em NestJS com JWT e Passport, arquitetura multi-tenant com Prisma ORM, arquivos no AWS S3 e e‑mails pelo Resend."
        ],
        [
          "Produto",
          "Participo das decisões de produto e de UX e da evolução do design system."
        ]
      ],
      technologies: [
        "React",
        "TypeScript",
        "NestJS",
        "Prisma",
        "Material UI",
        "React Query",
        "Redux",
      ],
    },
    {
      slug: "shifting",
      company: "SHIFTING",
      role: "Engenheiro de software",
      employmentType: "Meio período",
      period: "Jan 2025 — Mar 2026",
      duration: "1 ano 3 meses",
      location: "Nova York, Estados Unidos · Remoto",
      current: false,
      featured: true,
      brandColor: "#000000",
      brandText: "#FFFFFF",
      brandAccent: "#2F67D8",
      brandLogo: "/logos/shifting.png",
      pointColor: "#4BBFD3",
      summary:
        "Front-end no desenvolvimento e na manutenção de aplicações web com React e TypeScript, responsável por padronizar os estilos de um projeto legado.",
      highlights: [
        "Tema global com design tokens, centralizando cores, tipografia e espaçamentos de uma aplicação legada.",
        "Menos estilos duplicados e interface mais consistente com Material UI e Styled Components.",
        "Correção da validação de telefones internacionais, incluindo países que usam o mesmo código.",
      ],
      details: [
        [
          "Tema global",
          "Criei um tema com design tokens que centralizou cores, tipografia e espaçamentos de uma aplicação legada."
        ],
        [
          "Menos duplicação",
          "Reduzi estilos repetidos com Material UI e Styled Components, deixando a interface mais consistente e fácil de manter."
        ],
        [
          "Telefones internacionais",
          "Investiguei e corrigi falhas na validação de números de vários países, incluindo os que usam o mesmo código."
        ],
        [
          "Interfaces em produção",
          "Construí e mantive componentes, corrigi bugs e melhorei a experiência de uso."
        ]
      ],
      technologies: [
        "React",
        "TypeScript",
        "Material UI",
        "Styled Components",
        "Redux",
      ],
    },
  ],
  projects: [
    {
      slug: "morfos-3d",
      name: "Morfos 3D",
      eyebrow: "Atlas anatômico 3D interativo",
      period: "Dez 2026 — Atual",
      featured: true,
      heroOrbit: true,
      tone: "violet",
      brandColor: "#2B1459",
      brandAccent: "#8B5CF6",
      brandSecondary: "#C4B5FD",
      image: "/projects/morfos.webp",
      mainTools: ["React", "Three.js", "Gemini API", "GitHub Actions"],
      summary:
        "Atlas de anatomia humana em 3D, open source, com cinco sistemas do corpo, cortes em tempo real, quiz e tutor de IA.",
      description:
        "Atlas de anatomia humana para estudantes e profissionais de saúde. Funciona no computador, no tablet e no celular, e pode ser instalado para uso offline.",
      points: [
        "Cinco camadas: ossos, músculos, vasos, nervos e órgãos.",
        "Cortes em tempo real, laboratório de dissecação e quiz.",
        "Tutor de IA que leva da resposta direto à estrutura no modelo.",
        "Nomes em português, inglês e latim."
      ],
      challenge:
        "Transformar modelos anatômicos complexos em uma interface acessível, rápida e útil para estudo em diferentes dispositivos.",
      solution:
        "Uma aplicação React com Three.js e React Three Fiber, modelos GLB comprimidos com Draco e carregados sob demanda, e um tutor de IA que leva da resposta direto à estrutura no modelo 3D.",
      impact:
        "Cinco camadas (ossos, músculos, vasos, nervos e órgãos), cortes anatômicos em tempo real, laboratório de dissecação e quiz, com nomenclatura em português, inglês e latim.",
      architecture: [
        "React 19 com Vite e Tailwind CSS",
        "Three.js, React Three Fiber e Drei para a cena 3D",
        "Modelos GLB com compressão Draco e carregamento sob demanda",
        "Planos de corte sagital, coronal e axial em tempo real",
        "Tutor de IA com Gemini, via função serverless e streaming",
        "PWA instalável com funcionamento offline",
        "CI com GitHub Actions e testes unitários",
      ],
      technologies: [
        "React",
        "Three.js",
        "React Three Fiber",
        "React Drei",
        "Vite",
        "Tailwind CSS",
        "Draco",
        "Gemini API",
        "PWA",
      ],
      links: {
        live: "https://morfos-3d.vercel.app/",
        repository: "https://github.com/dev-PedroOliveira/morfos-3d",
      },
    },
    {
      slug: "membrus",
      name: "Membrus",
      eyebrow: "SaaS multi-tenant",
      period: "Jan 2026 — Atual",
      featured: true,
      tone: "lime",
      brandColor: "#2563EB",
      brandAccent: "#529BFF",
      brandSecondary: "#7BC9FF",
      brandLogo: "/logos/membrus.png",
      image: "/projects/membrus.webp",
      mainTools: ["React", "TypeScript", "NestJS", "Prisma"],
      summary:
        "Plataforma para gestão de membros, comunicação e administração de igrejas.",
      description:
        "Co-fundei e desenvolvi o Membrus com meu irmão. Em nosso primeiro mês, alcançamos clientes pagantes em diferentes regiões do Brasil, com o produto já validado em produção.",
      points: [
        "Reúne o que antes dependia de tarefas manuais e ferramentas separadas.",
        "Gestão de membros, comunicação e administração da igreja.",
        "Aplicação multi-tenant, com APIs modulares em NestJS."
      ],
      challenge:
        "Centralizar processos que antes dependiam de tarefas manuais e ferramentas desconectadas, criando uma experiência simples para administradores e membros.",
      solution:
        "Uma aplicação web multi-tenant com frontend em React 19 e TypeScript, APIs modulares em NestJS e persistência com Prisma ORM.",
      impact:
        "Clientes pagantes em diferentes regiões do Brasil já no primeiro mês de operação.",
      architecture:
        [
          "React 19 + TypeScript com Vite",
          "Material UI, React Query e React Hook Form + Zod",
          "NestJS, Node.js e APIs modulares",
          "JWT/Passport, class-validator, Helmet e throttling",
          "Prisma ORM para schema, migrations e consistência",
          "AWS S3 e Resend para arquivos e emails transacionais",
        ],
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Material UI",
        "React Query",
        "NestJS",
        "Node.js",
        "Prisma",
        "AWS S3",
        "Resend",
      ],
      links: {
        live: "https://sobre.membrus.dev.br/#",
        repository: "",
      },
    },
  ],
  skills: [
    {
      title: "Linguagens",
      items: [
        "JavaScript",
        "TypeScript",
        "HTML",
        "CSS",
        "Java",
        "Python"
      ]
    },
    {
      title: "Front-end",
      items: [
        "React",
        "Redux",
        "React Query",
        "React Hook Form",
        "Vite",
        "Material UI",
        "Styled Components",
        "Tailwind CSS",
        "Three.js",
        "WebGL",
        "PWA"
      ]
    },
    {
      title: "Back-end",
      items: [
        "Node.js",
        "NestJS",
        "APIs REST",
        "JWT",
        "Passport",
        "Prisma ORM"
      ]
    },
    {
      title: "IA",
      items: [
        "Workflows com IA",
        "Agentes automatizados",
        "Google Gemini API"
      ]
    },
    {
      title: "Nuvem",
      items: [
        "AWS S3",
        "Vercel",
        "Resend",
        "Docker (básico)"
      ]
    },
    {
      title: "Time",
      items: [
        "Git",
        "GitHub",
        "Revisão de código",
        "GitHub Actions",
        "Figma"
      ]
    }
  ],
  education: [
    {
      institution: "Centro Universitário IBMR",
      degree: "Curso Superior de Tecnologia (CST)",
      field: "Análise e Desenvolvimento de Sistemas",
      period: "Jan 2026 — Jul 2028",
      current: true,
    },
  ],
};
