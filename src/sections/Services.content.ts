import { t } from "intlayer";

const servicesContent = {
  key: "services",
  content: {
    title: t({
      pt: "Soluções para o seu Negócio",
      en: "Solutions for your Business",
    }),
    subtitle: t({
      pt: "Ajudando empresas a faturar mais e otimizar tempo com tecnologia de ponta e sistemas modulares. Agora, com uma camada a mais: fazer a sua empresa ser encontrada, entendida e recomendada também pela IA.",
      en: "Helping companies increase revenue and save time with cutting-edge technology and modular systems. Now with one more layer: making your business found, understood and recommended by AI too.",
    }),
    items: [
      {
        id: "ai-ready-sites",
        title: t({ pt: "Sites Prontos para Agentes de IA", en: "AI Agent-Ready Websites" }),
        description: t({
          pt: "Seu cliente já pergunta para a IA onde se hospedar, onde jantar, quanto custa e se há disponibilidade. Eu preparo o seu site para responder certo: arquivo llms.txt, dados estruturados e servidor MCP com consulta de preço, disponibilidade e solicitação de reserva — sempre com aprovação humana, permissão e registro de tudo.",
          en: "Your customers already ask AI where to stay, where to eat, how much it costs and whether there is availability. I prepare your website to answer correctly: an llms.txt file, structured data and an MCP server for price lookup, availability and booking requests — always with human approval, permissions and a full log.",
        }),
        tags: ["llms.txt", "Dados estruturados", "MCP", "Auditoria de IA"],
      },
      {
        id: "web-systems",
        title: t({ pt: "Sistemas Web Personalizados", en: "Custom Web Systems" }),
        description: t({
          pt: "Desenvolvimento de ecossistemas robustos voltados para B2B utilizando NestJS, React, Java + Spring Boot, Next.js, entre outros. Sistemas feitos para durar, escalar e integrar com o que você já usa.",
          en: "Development of robust B2B ecosystems using NestJS, React, Java + Spring Boot, Next.js and others. Systems built to last, scale and integrate with what you already use.",
        }),
        tags: [],
      },
      {
        id: "ecommerce",
        title: t({ pt: "E-commerce & Pagamentos", en: "E-commerce & Payments" }),
        description: t({
          pt: "Lojas virtuais com integração das gateways Stripe, Asaas, entre outras. Pagamento transparente e seguro, com gestão de produtos, estoque, assinaturas e checkout otimizado para converter.",
          en: "Online stores integrated with Stripe, Asaas and other gateways. Transparent and secure payments, with product, stock and subscription management and a checkout optimized to convert.",
        }),
        tags: [],
      },
      {
        id: "process-automation",
        title: t({ pt: "Automação de Processos", en: "Process Automation" }),
        description: t({
          pt: "Integração segura com APIs de terceiros, reduzindo custos operacionais de equipes. Conciliações, relatórios, notificações e rotinas repetitivas rodando sozinhas — e com registro do que foi feito.",
          en: "Secure integration with third-party APIs, reducing team operating costs. Reconciliations, reports, notifications and repetitive routines running on their own — with a log of what was done.",
        }),
        tags: [],
      },
      {
        id: "mobile-apps",
        title: t({ pt: "Aplicativos Mobile", en: "Mobile Applications" }),
        description: t({
          pt: "Desenvolvimento híbrido focado em UX excepcional usando React Native e Expo. Um app para iOS e Android a partir de uma base só, integrado ao seu sistema web.",
          en: "Hybrid development focused on exceptional UX using React Native and Expo. One app for iOS and Android from a single codebase, integrated with your web system.",
        }),
        tags: [],
      }
    ]
  }
};

export default servicesContent;
