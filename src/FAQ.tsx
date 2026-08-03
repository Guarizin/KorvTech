import { useState } from 'react';
import { Plus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Quanto tempo demora para desenvolver um site?',
    answer:
      'Depende da complexidade. Uma landing page simples fica pronta em 5 a 10 dias. Sites institucionais completos, entre 2 e 4 semanas. Projetos maiores como sistemas ou aplicativos, o prazo é definido após o briefing.',
  },
  {
    question: 'Quanto custa um projeto na KorvTech?',
    answer:
      'Cada projeto é único, então o valor é sob medida. Depois do briefing, envio um orçamento detalhado com escopo, prazo e valor. O objetivo é entregar algo que caiba no seu bolso e traga resultado real.',
  },
  {
    question: 'Vocês fazem manutenção depois de entregar o site?',
    answer:
      'Sim! Ofereço planos de manutenção para atualizações, ajustes, correções e melhorias contínuas. Também é possível contratar melhorias pontuais quando precisar.',
  },
  {
    question: 'Meu site vai funcionar bem no celular?',
    answer:
      'Com certeza. Todos os projetos são desenvolvidos com design responsivo, ou seja, se adaptam perfeitamente a qualquer tela: celular, tablet ou computador.',
  },
  {
    question: 'Posso pedir alterações durante o desenvolvimento?',
    answer:
      'Sim! O processo é colaborativo. Durante o projeto você acompanha as entregas e pode solicitar ajustes. A ideia é entregar exatamente o que você imaginou (ou até melhor).',
  },
  {
    question: 'Vocês ajudam com hospedagem e domínio?',
    answer:
      'Sim, ofereço todo o suporte para publicar seu site no ar, configurar domínio próprio e escolher a melhor hospedagem para o seu caso.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.question}
            className={`faq-item ${isOpen ? 'faq-open' : ''}`}
          >
            <button
              className="faq-question"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <span className="faq-icon">
                <Plus size={22} strokeWidth={2.5} />
              </span>
            </button>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
