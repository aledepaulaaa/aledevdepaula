import { t } from "intlayer";

const aboutContent = {
  key: "about",
  content: {
    title: t({
      pt: "Sobre",
      en: "About Me",
    }),
    intro: t({
      pt: "Engenheiro de Software & Consultor",
      en: "Software Engineer & Consultant",
    }),
    description: t({
      pt: "Sou Alexandre de Paula, Engenheiro de Software com especialidade em desenvolvimento web e mobile. Construo sistemas web personalizados, e-commerces com pagamentos, automações com integração de APIs e aplicativos com React Native e Expo, usando principalmente NestJS, React, Next.js, Java + Spring Boot e Node.js.",
      en: "I'm Alexandre de Paula, a Software Engineer specialized in web and mobile development. I build custom web systems, e-commerce with payments, API-integrated automations and apps with React Native and Expo, mainly using NestJS, React, Next.js, Java + Spring Boot and Node.js.",
    }),
    sectorExperience: t({
      pt: "Trabalho com automação no setor hoteleiro, o que me deu repertório prático sobre reserva, preço, disponibilidade e integração entre sistemas — justamente os dados que hoje precisam estar legíveis também para agentes de IA.",
      en: "I work with automation in the hospitality sector, which gave me hands-on experience with bookings, pricing, availability and system integration — exactly the data that now also needs to be readable by AI agents.",
    }),
    vision: t({
      pt: "Minha proposta nesta nova fase é simples: continuar construindo o sistema que a sua empresa usa, e deixar esse sistema pronto para ser encontrado, entendido e acionado pela IA, com controle e aprovação humana.",
      en: "My proposal in this new phase is simple: keep building the system your business uses, and make it ready to be found, understood and used by AI, with human control and approval.",
    }),
    experience: t({
      pt: "3+ Anos de Experiência",
      en: "3+ Years of Experience",
    }),
    educationTitle: t({
      pt: "Formação & Certificações",
      en: "Education & Certifications",
    }),
    courseTitle: t({
      pt: "Cursos & Certificações",
      en: "Courses & Certifications",
    }),
    degree: t({
      pt: "Análise e Desenvolvimento de Sistemas (UNOPAR)",
      en: "Systems Analysis and Development (UNOPAR)",
    }),
    degreeStatus: t({
      pt: "Concluindo (Último Semestre)",
      en: "In conclusion (Last Semester)",
    }),
    // Voltando para uma estrutura simples para evitar bugs de Proxy do Intlayer em campos aninhados
    courses: {
      node: t({ pt: "Node.js Developer (Udemy)", en: "Node.js Developer (Udemy)" }),
      nest: t({ pt: "APIs Modernas com NestJS (Udemy)", en: "Modern APIs with NestJS (Udemy)" }),
      java: t({ pt: "Java + Spring Boot (Udemy)", en: "Java + Spring Boot (Udemy)" }),
      uiux: t({ pt: "UI/UX Design e Web (Udemy)", en: "UI/UX Design and Web (Udemy)" }),
    }
  }
};

export default aboutContent;
