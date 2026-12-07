import { t } from "intlayer";

const portfolioContent = {
  key: "portfolio",
  content: {
    title: t({
      pt: "Projetos & Cases",
      en: "Projects & Cases",
    }),
    viewGithub: t({
      pt: "Ver no GitHub",
      en: "View on GitHub",
    }),
    viewPlatform: t({
      pt: "Visitar Plataforma",
      en: "Visit Platform",
    }),
    saasLabel: t({
      pt: "Caso SaaS",
      en: "SaaS Case",
    }),
    developmentLabel: t({
      pt: "Em Desenvolvimento",
      en: "In Development",
    }),
    agentBaseLabel: t({
      pt: "Base para agentes: dados, automação e integração",
      en: "Agent-ready foundation: data, automation and integration",
    }),
    projects: [
      {
        id: "biomeat",
        title: "Biomeat",
        description: t({
          pt: "Plataforma e-commerce especializada em alimentação natural para pets, com integração de pagamentos e gestão de assinaturas. Preço, produto e checkout estruturados — a mesma base que um agente precisa para consultar e vender sem inventar.",
          en: "E-commerce platform specialized in natural pet food, with payment integration and subscription management. Structured prices, products and checkout — the same foundation an agent needs to look up and sell without making things up."
        }),
        tags: ["E-commerce", "Stripe", "NextJS", "PostgreSQL"],
      },
      {
        id: "bora",
        title: "Bora (Micro-SaaS)",
        description: t({
          pt: "Lembretes inteligentes integrados ao WhatsApp com IA e Cronjobs. Foco em remover o atrito da organização pessoal. Prova prática de automação acionada por mensagem, com horário, regra e registro.",
          en: "Smart reminders integrated with WhatsApp using AI and Cronjobs. Focused on removing friction from personal organization. Hands-on proof of message-triggered automation, with schedules, rules and logging."
        }),
        tags: ["React", "React Native", "Node.js", "NextJs", "Cronjobs", "WhatsApp API", "IA", "PWA"],
      },
      {
        id: "integrador",
        title: "Integrador NF",
        description: t({
          pt: "Automação de conciliação bancária e fiscal entre Conta Azul e sistemas externos. Integração com sistema real, tratamento de divergência e rotina sem retrabalho manual.",
          en: "Bank and tax reconciliation automation between Conta Azul and external systems. Integration with a real system, discrepancy handling and a routine with no manual rework."
        }),
        tags: ["Automation", "NodeJS", "APIs REST"],
      },
      {
        id: "saas_contabil",
        title: "SaaS Contábil",
        description: t({
          pt: "Plataforma de gestão contábil com foco em automação de processos e integração com sistemas externos. Dados financeiros organizados, acessíveis e prontos para consulta estruturada.",
          en: "Accounting management platform focused on process automation and integration with external systems. Financial data that is organized, accessible and ready for structured lookup."
        }),
        tags: ["SaaS", "Vite", "React", "Java + Spring Boot", "Automation", "PostgreSQL"],
      },
      {
        id: "sintonizai",
        title: "Sintonizaí",
        description: t({
          pt: "App de descoberta de cultura, eventos e experiências ao vivo na sua cidade. Desenvolvido com React Native (Expo) para a Virada Cultural de São Paulo.",
          en: "Live culture, events, and experiences discovery app in your city. Developed with React Native (Expo) for the São Paulo Cultural Marathon."
        }),
        tags: ["React Native", "Expo", "Firebase", "Geolocation", "Mobile"],
      },
      {
        id: "rastrearja",
        title: "Rastrear Já",
        description: t({
          pt: "Sistema de monitoramento em tempo real com alertas instantâneos, bloqueio de motor e relatórios detalhados.",
          en: "Real-time monitoring system with instant alerts, engine blocking, and detailed reports."
        }),
        tags: ["Real-time", "IoT", "React", "NodeJS", "Google Cloud"],
      },
      {
        id: "iara",
        title: "IARA (PWA)",
        description: t({
          pt: "Índice Para Autonomia, Renda e Autocuidado. Gestão financeira com foco em UX e acessibilidade para o público feminino.",
          en: "Index for Autonomy, Income, and Self-care. Financial management focused on UX and accessibility for a female audience."
        }),
        tags: ["PWA", "React", "UX/UI", "NextJS", "Financeiro"],
      },
      {
        id: "aznegadaz",
        title: "AZNEGADAZ",
        description: t({
          pt: "E-commerce de moda com sistema de estoque inteligente e checkout otimizado.",
          en: "Fashion e-commerce with intelligent stock system and optimized checkout."
        }),
        tags: ["E-commerce", "React", "Firebase", "NextJs"],
      },
      {
        id: "solida",
        title: "Sólida",
        description: t({
          pt: "Plataforma de perícias contábeis e financeiras com alta precisão e suporte técnico especializado.",
          en: "Accounting and financial expertise platform with high precision and specialized technical support."
        }),
        tags: ["WordPress", "PHP", "MySQL"],
      }
    ]
  }
};

export default portfolioContent;
