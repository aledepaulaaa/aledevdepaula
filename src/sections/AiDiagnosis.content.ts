import { t } from "intlayer";

const aiDiagnosisContent = {
  key: "aiDiagnosis",
  content: {
    title: t({
      pt: "O que a IA diz sobre você hoje?",
      en: "What does AI say about you today?",
    }),
    subtitle: t({
      pt: "Antes de vender qualquer correção, eu mostro o problema. Pergunto para os assistentes de IA como um cliente perguntaria — e registro a resposta literal, com captura de tela.",
      en: "Before selling any fix, I show you the problem. I ask AI assistants what a customer would ask — and record the literal answer, with a screenshot.",
    }),
    disclaimer: t({
      pt: "Exemplos ilustrativos. A sua auditoria usa perguntas e respostas reais sobre a sua empresa.",
      en: "Illustrative examples. Your audit uses real questions and answers about your business.",
    }),
    questionLabel: t({ pt: "Pergunta", en: "Question" }),
    answerLabel: t({ pt: "Resposta comum hoje", en: "Common answer today" }),
    examples: [
      {
        question: t({
          pt: "“Quanto custa a diária neste hotel no próximo fim de semana, para 2 pessoas?”",
          en: "“How much is a night at this hotel next weekend, for 2 people?”",
        }),
        answer: t({
          pt: "Preço estimado, desatualizado ou link para um intermediário, em vez do seu canal oficial.",
          en: "An estimated or outdated price, or a link to a third-party site instead of your official channel.",
        }),
      },
      {
        question: t({
          pt: "“Este restaurante abre hoje? Tem mesa para 4 pessoas?”",
          en: "“Is this restaurant open today? Is there a table for 4?”",
        }),
        answer: t({
          pt: "Horário antigo, “não encontrei informações” ou um concorrente citado no lugar.",
          en: "Old opening hours, “I couldn't find information” or a competitor mentioned instead.",
        }),
      },
      {
        question: t({
          pt: "“Qual é a política de cancelamento?”",
          en: "“What is the cancellation policy?”",
        }),
        answer: t({
          pt: "Regra inventada ou copiada de outro estabelecimento.",
          en: "A made-up rule, or one copied from another business.",
        }),
      },
    ],
    closing: t({
      pt: "Se a IA não encontra seu preço, sua disponibilidade e suas regras, ela recomenda o concorrente — ou inventa a resposta. A auditoria mostra exatamente onde isso acontece no seu caso.",
      en: "If AI can't find your prices, availability and rules, it recommends a competitor — or makes up the answer. The audit shows exactly where this happens in your case.",
    }),
    cta: t({
      pt: "Ver o que a IA diz sobre a minha empresa",
      en: "See what AI says about my business",
    }),
  },
};

export default aiDiagnosisContent;
