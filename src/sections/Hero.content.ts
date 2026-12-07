import { t } from "intlayer";

const heroContent = {
  key: "hero",
  content: {
    badge: t({
      pt: "Especialista em Engenharia de Software",
      en: "Software Engineering Specialist",
    }),
    title: {
      part1: t({
        pt: "Seu site hoje é",
        en: "Today, your website is",
      }),
      highlight: t({
        pt: "invisível para IA.",
        en: "invisible to AI.",
      }),
    },
    subtitle: t({
      pt: "Eu transformo sites em sistemas prontos para agentes de IA — com preço, disponibilidade e reserva legíveis por assistentes como ChatGPT e Claude, sem o cliente precisar navegar. E continuo construindo os sistemas web, e-commerces e apps por trás disso.",
      en: "I turn websites into systems ready for AI agents — with prices, availability and booking readable by assistants like ChatGPT and Claude, without the customer having to browse. And I keep building the web systems, e-commerce and apps behind it.",
    }),
    ctaPrimary: t({
      pt: "Quero uma auditoria gratuita do meu site",
      en: "I want a free audit of my website",
    }),
    ctaSecondary: t({
      pt: "Ver como funciona",
      en: "See how it works",
    }),
    supportLine: t({
      pt: "Auditoria sem compromisso. Você recebe, com capturas reais, o que a IA está dizendo sobre a sua empresa hoje — certo ou errado.",
      en: "No-commitment audit. You get, with real screenshots, what AI is saying about your business today — right or wrong.",
    }),
  },
};

export default heroContent;
