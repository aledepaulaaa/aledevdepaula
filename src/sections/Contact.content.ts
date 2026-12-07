import { t } from "intlayer";

const contactContent = {
  key: "contact",
  content: {
    title: t({
      pt: "Descubra o que a IA já diz sobre a sua empresa — certo ou errado.",
      en: "Find out what AI already says about your business — right or wrong.",
    }),
    subtitle: t({
      pt: "Peça uma auditoria gratuita de visibilidade para IA e veja, com capturas reais, o que os assistentes respondem hoje sobre o seu preço, sua disponibilidade e suas regras. Sem compromisso e sem valor fechado antes de entender o seu caso.",
      en: "Request a free AI visibility audit and see, with real screenshots, what assistants answer today about your prices, availability and rules. No commitment and no fixed price before understanding your case.",
    }),
    cta: t({
      pt: "Pedir minha auditoria gratuita",
      en: "Request my free audit",
    }),
    whatsapp: t({
      pt: "WhatsApp Direto",
      en: "Direct WhatsApp",
    }),
    email: t({
      pt: "E-mail Comercial",
      en: "Business Email",
    }),
    form: {
      title: t({ pt: "Pedir auditoria de visibilidade para IA", en: "Request an AI visibility audit" }),
      name: t({ pt: "Nome", en: "Name" }),
      company: t({ pt: "Empresa", en: "Company" }),
      niche: t({ pt: "Nicho", en: "Industry" }),
      nicheSelect: t({ pt: "Selecione", en: "Select" }),
      nicheHotel: t({ pt: "Hotel / pousada", en: "Hotel / inn" }),
      nicheRestaurant: t({ pt: "Restaurante", en: "Restaurant" }),
      nicheOther: t({ pt: "Outro", en: "Other" }),
      city: t({ pt: "Cidade", en: "City" }),
      website: t({ pt: "Site atual (se tiver)", en: "Current website (if any)" }),
      contact: t({ pt: "Telefone ou e-mail", en: "Phone or email" }),
      message: t({
        pt: "O que você mais quer que a IA responda certo sobre a sua empresa?",
        en: "What do you most want AI to answer correctly about your business?",
      }),
      required: t({ pt: "Campo obrigatório", en: "Required field" }),
      submit: t({ pt: "Enviar pedido de auditoria", en: "Send audit request" }),
      success: t({
        pt: "Pedido recebido. Vou testar o que a IA responde sobre a sua empresa e retorno com o relatório curto e os próximos passos.",
        en: "Request received. I'll test what AI answers about your business and get back to you with the short report and next steps.",
      }),
      successHint: t({
        pt: "O pedido segue pelo WhatsApp: se a conversa não abriu, toque abaixo para enviar.",
        en: "The request is sent via WhatsApp: if the chat didn't open, tap below to send it.",
      }),
      sending: t({ pt: "Enviando...", en: "Sending..." }),
      error: t({
        pt: "Não foi possível enviar o seu pedido agora.",
        en: "Your request couldn't be sent right now.",
      }),
      errorHint: t({
        pt: "Seus dados não se perderam: toque abaixo para enviar o mesmo pedido pelo WhatsApp.",
        en: "Your details weren't lost: tap below to send the same request via WhatsApp.",
      }),
      openWhatsapp: t({ pt: "Abrir WhatsApp", en: "Open WhatsApp" }),
      privacy: t({
        pt: "Seus dados são usados só para preparar a auditoria e responder ao seu pedido. Solicitações de reserva de clientes, quando existirem no projeto, ficam registradas apenas para a sua equipe aprovar.",
        en: "Your data is used only to prepare the audit and reply to your request. Customer booking requests, when part of the project, are logged only for your team to approve.",
      }),
    },
  }
};

export default contactContent;
