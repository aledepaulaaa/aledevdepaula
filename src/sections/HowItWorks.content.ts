import { t } from "intlayer";

const howItWorksContent = {
  key: "howItWorks",
  content: {
    title: t({
      pt: "Como funciona: auditoria, implantação, acompanhamento",
      en: "How it works: audit, implementation, follow-up",
    }),
    stepLabel: t({ pt: "Passo", en: "Step" }),
    steps: [
      {
        title: t({ pt: "Auditoria", en: "Audit" }),
        description: t({
          pt: "Eu pergunto para a IA como o seu cliente perguntaria, registro as respostas e comparo com um concorrente direto. Você recebe um relatório curto, com capturas reais e um plano em três passos.",
          en: "I ask AI what your customer would ask, record the answers and compare them with a direct competitor. You get a short report with real screenshots and a three-step plan.",
        }),
      },
      {
        title: t({ pt: "Implantação", en: "Implementation" }),
        description: t({
          pt: "Corrijo e estruturo os dados, publico a camada legível por máquina (llms.txt e dados estruturados) e ativo as ferramentas do servidor MCP com permissão, limite e registro.",
          en: "I fix and structure the data, publish the machine-readable layer (llms.txt and structured data) and enable the MCP server tools with permissions, limits and logging.",
        }),
      },
      {
        title: t({ pt: "Acompanhamento", en: "Follow-up" }),
        description: t({
          pt: "Monitoro as consultas que os agentes fazem, atualizo os dados quando preço, cardápio ou política mudam e mostro, em relatório simples, quantas consultas e solicitações de reserva chegaram por esse canal.",
          en: "I monitor the lookups agents make, update the data when prices, menus or policies change and show, in a simple report, how many lookups and booking requests came through this channel.",
        }),
      },
    ],
  },
};

export default howItWorksContent;
