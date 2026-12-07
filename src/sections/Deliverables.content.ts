import { t } from "intlayer";

const deliverablesContent = {
  key: "deliverables",
  content: {
    title: t({
      pt: "Não é só um site. É uma porta oficial para agentes.",
      en: "It's not just a website. It's an official door for agents.",
    }),
    subtitle: t({
      pt: "Nada de forçar entrada no site dos outros, furar verificação ou raspar plataforma de terceiros. A proposta é o inverso: abrir, de propósito, a porta do seu próprio site para os agentes — com permissão, limite e registro.",
      en: "No forcing into other people's websites, bypassing verification or scraping third-party platforms. The idea is the opposite: deliberately opening your own website's door to agents — with permission, limits and logging.",
    }),
    layerLabel: t({ pt: "Camada", en: "Layer" }),
    layers: [
      {
        title: t({ pt: "Auditoria de visibilidade para IA", en: "AI visibility audit" }),
        description: t({
          pt: "Testo o que os assistentes respondem hoje sobre a sua empresa e entrego um relatório curto, de uma a duas páginas, com o que está errado, o que está faltando e o que o concorrente faz melhor.",
          en: "I test what assistants answer about your business today and deliver a short one-to-two-page report on what is wrong, what is missing and what the competition does better.",
        }),
      },
      {
        title: t({ pt: "Dados legíveis por máquina", en: "Machine-readable data" }),
        description: t({
          pt: "Arquivo llms.txt, dados estruturados (Schema.org) e páginas com preço, disponibilidade, horários e políticas escritos em texto claro — sem depender só de imagem, banner, PDF ou JavaScript.",
          en: "An llms.txt file, structured data (Schema.org) and pages with prices, availability, opening hours and policies in plain text — not relying only on images, banners, PDFs or JavaScript.",
        }),
      },
      {
        title: t({ pt: "Servidor MCP com ferramentas claras", en: "MCP server with clear tools" }),
        description: t({
          pt: "Poucas ferramentas, com nomes óbvios: consultar preço, consultar disponibilidade, consultar cardápio e horários, solicitar reserva e solicitar orçamento. O agente consulta e registra. Ele não inventa.",
          en: "A few tools with obvious names: check price, check availability, check menu and hours, request a booking and request a quote. The agent looks up and logs. It doesn't make things up.",
        }),
      },
      {
        title: t({ pt: "Governança, permissão e registro", en: "Governance, permissions and logging" }),
        description: t({
          pt: "O que o agente pode fazer sozinho, o que ele só pode preparar e o que é proibido ficam definidos por escrito. Cada consulta gera registro, o acesso é por chave e pode ser desligado a qualquer momento.",
          en: "What the agent may do on its own, what it may only prepare and what is forbidden are defined in writing. Every lookup is logged, access is by key and can be switched off at any time.",
        }),
      },
    ],
  },
};

export default deliverablesContent;
