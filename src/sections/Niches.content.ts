import { t } from "intlayer";

const approvalHighlight = t({
  pt: "só vale depois da confirmação da sua equipe.",
  en: "only counts after your team confirms it.",
});

const nichesContent = {
  key: "niches",
  content: {
    questionsTitle: t({
      pt: "Perguntas que o seu site precisa responder bem",
      en: "Questions your website needs to answer well",
    }),
    agentTitle: t({
      pt: "O que o agente poderá fazer (com a sua equipe no controle)",
      en: "What the agent will be able to do (with your team in control)",
    }),
    hotel: {
      title: t({ pt: "A IA sabe quanto custa a sua diária?", en: "Does AI know your nightly rate?" }),
      description: t({
        pt: "Quando o hóspede pergunta a um assistente de IA, ele precisa encontrar sua disponibilidade, sua diária e suas políticas no seu canal oficial — não uma estimativa, nem a página de um intermediário que cobra comissão pela reserva que poderia ter vindo direto.",
        en: "When a guest asks an AI assistant, it needs to find your availability, your rate and your policies on your official channel — not an estimate, nor the page of an intermediary charging commission on a booking that could have come direct.",
      }),
      questions: [
        { text: t({ pt: "Quanto custa a diária para estas datas e quantas pessoas?", en: "How much is the rate for these dates and this many people?" }) },
        { text: t({ pt: "Tem quarto disponível neste fim de semana?", en: "Is there a room available this weekend?" }) },
        { text: t({ pt: "O café da manhã está incluído? E o estacionamento?", en: "Is breakfast included? And parking?" }) },
        { text: t({ pt: "Qual é a política de cancelamento?", en: "What is the cancellation policy?" }) },
        { text: t({ pt: "Aceita pet? Tem berço? O quarto é acessível?", en: "Are pets allowed? Is there a crib? Is the room accessible?" }) },
        { text: t({ pt: "Qual é o horário de check-in e check-out?", en: "What are the check-in and check-out times?" }) },
        { text: t({ pt: "Fica a que distância da praia, do centro ou do evento?", en: "How far is it from the beach, downtown or the event?" }) },
      ],
      agentActions: [
        { text: t({ pt: "Consultar disponibilidade e diária, com impostos e o que está incluído.", en: "Check availability and rates, with taxes and what is included." }) },
        { text: t({ pt: "Consultar políticas: cancelamento, check-in, pet, estacionamento e café.", en: "Check policies: cancellation, check-in, pets, parking and breakfast." }) },
        {
          text: t({
            pt: "Solicitar reserva e solicitar orçamento para grupos e eventos — a solicitação fica registrada e",
            en: "Request a booking and request a quote for groups and events — the request is logged and",
          }),
          highlight: approvalHighlight,
        },
      ],
      trust: t({
        pt: "Reserva mexe com inventário real e com dinheiro. Por isso, aqui o agente consulta, monta e registra. Quem confirma é um humano da sua equipe. Isso não é limitação — é o que impede overbooking e reserva falsa.",
        en: "Bookings involve real inventory and money. That's why here the agent looks up, prepares and logs. A human on your team confirms. That's not a limitation — it's what prevents overbooking and fake bookings.",
      }),
      cta: t({ pt: "Pedir auditoria para o meu hotel", en: "Request an audit for my hotel" }),
    },
    restaurant: {
      title: t({ pt: "A IA sabe o seu cardápio e se você tem mesa hoje?", en: "Does AI know your menu and whether you have a table tonight?" }),
      description: t({
        pt: "Cardápio em imagem, PDF desatualizado e horário errado fazem o restaurante sumir da resposta. Quem pergunta “onde jantar hoje perto daqui, com reserva para quatro pessoas” decide em minutos. Se a IA não encontra a sua casa, você nem entra na lista.",
        en: "A menu in an image, an outdated PDF and wrong opening hours make a restaurant disappear from the answer. Whoever asks “where to have dinner nearby tonight, with a booking for four” decides in minutes. If AI can't find your place, you're not even on the list.",
      }),
      questions: [
        { text: t({ pt: "Vocês abrem hoje? Até que horas?", en: "Are you open today? Until what time?" }) },
        { text: t({ pt: "Precisa reservar? Tem mesa para quantas pessoas?", en: "Do I need to book? Is there a table for how many people?" }) },
        { text: t({ pt: "Qual é o cardápio e quanto custam os pratos principais?", en: "What is on the menu and how much are the main dishes?" }) },
        { text: t({ pt: "Tem opção vegetariana, sem glúten ou infantil?", en: "Are there vegetarian, gluten-free or kids' options?" }) },
        { text: t({ pt: "Fica onde? Tem estacionamento ou valet?", en: "Where is it? Is there parking or valet?" }) },
        { text: t({ pt: "Fazem evento, aniversário ou reserva para grupo?", en: "Do you host events, birthdays or group bookings?" }) },
        { text: t({ pt: "Entregam ou é só salão?", en: "Do you deliver or is it dine-in only?" }) },
      ],
      agentActions: [
        { text: t({ pt: "Consultar cardápio em texto estruturado, com preços e restrições alimentares.", en: "Check the menu as structured text, with prices and dietary restrictions." }) },
        { text: t({ pt: "Consultar horários, localização e regras da casa.", en: "Check opening hours, location and house rules." }) },
        {
          text: t({
            pt: "Consultar disponibilidade de mesa e solicitar reserva ou orçamento de evento — a solicitação fica registrada e",
            en: "Check table availability and request a booking or an event quote — the request is logged and",
          }),
          highlight: approvalHighlight,
        },
      ],
      cta: t({ pt: "Pedir auditoria para o meu restaurante", en: "Request an audit for my restaurant" }),
    },
  },
};

export default nichesContent;
