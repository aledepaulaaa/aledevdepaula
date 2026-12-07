import { t } from "intlayer";

const securityContent = {
  key: "security",
  content: {
    title: t({
      pt: "O agente trabalha. Você aprova o que importa.",
      en: "The agent works. You approve what matters.",
    }),
    subtitle: t({
      pt: "Nenhum agente confirma reserva, altera preço, aplica desconto ou cobra sozinho neste modelo. Ele informa, consulta e registra a solicitação. A decisão final continua com a sua equipe.",
      en: "In this model, no agent confirms a booking, changes a price, applies a discount or charges on its own. It informs, looks up and logs the request. The final decision stays with your team.",
    }),
    rules: [
      {
        label: t({ pt: "Pode fazer sozinho", en: "Can do on its own" }),
        text: t({
          pt: "Informar preço, disponibilidade, cardápio, horários, localização e políticas oficiais.",
          en: "Provide prices, availability, menu, opening hours, location and official policies.",
        }),
      },
      {
        label: t({ pt: "Só pode preparar", en: "Can only prepare" }),
        text: t({
          pt: "Solicitação de reserva, solicitação de orçamento e encaminhamento para a equipe.",
          en: "Booking requests, quote requests and handing over to the team.",
        }),
      },
      {
        label: t({ pt: "Nunca faz", en: "Never does" }),
        text: t({
          pt: "Confirmar reserva, alterar preço, aplicar desconto ou cobrar.",
          en: "Confirm bookings, change prices, apply discounts or charge.",
        }),
      },
      {
        label: t({ pt: "Tudo registrado", en: "Everything logged" }),
        text: t({
          pt: "Data, hora, ferramenta usada, pedido feito e protocolo gerado.",
          en: "Date, time, tool used, request made and protocol number generated.",
        }),
      },
      {
        label: t({ pt: "Acesso por chave", en: "Key-based access" }),
        text: t({
          pt: "Por cliente, com limite de chamadas e possibilidade de revogar ou desligar as solicitações sem derrubar as consultas.",
          en: "Per client, with rate limits and the option to revoke access or switch off requests without taking lookups down.",
        }),
      },
      {
        label: t({ pt: "Fonte única de verdade", en: "Single source of truth" }),
        text: t({
          pt: "Preço e disponibilidade vêm sempre da fonte oficial que você definir. Se o dado muda lá, muda para a IA também.",
          en: "Prices and availability always come from the official source you choose. If the data changes there, it changes for AI too.",
        }),
      },
    ],
    disclaimer: t({
      pt: "Não prometo posição garantida nas respostas da IA, nem contorno de bloqueio em sites de terceiros. Eu controlo a qualidade e a disponibilidade dos seus dados oficiais. É isso que faz a IA responder certo quando ela consulta a sua empresa.",
      en: "I don't promise a guaranteed position in AI answers, nor bypassing blocks on third-party websites. I control the quality and availability of your official data. That's what makes AI answer correctly when it looks up your business.",
    }),
  },
};

export default securityContent;
