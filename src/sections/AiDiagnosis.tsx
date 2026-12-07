import { useIntlayer } from 'react-intlayer';
import { ArrowRight, MessageSquareText, TriangleAlert } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { SectionHeader } from '../components/SectionHeader';
import { scrollToSection } from '../utils/scrollToSection';

export function AiDiagnosis() {
  const content = useIntlayer('aiDiagnosis');
  if (!content) return null;
  const { title, subtitle, disclaimer, questionLabel, answerLabel, examples, closing, cta } = content;

  return (
    <section id="ai-diagnosis" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeader title={title} subtitle={subtitle} />

        <p className="text-center text-xs uppercase tracking-widest font-bold text-dark-primary mb-8 flex items-center justify-center gap-2">
          <TriangleAlert size={14} /> {disclaimer}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {examples.map((example: any, index: number) => (
            <Card key={`ai-example-${index}`} delay={index * 0.1} className="p-8 rounded-3xl flex flex-col gap-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-dark-accent flex items-center gap-2 mb-3">
                  <MessageSquareText size={14} /> {questionLabel}
                </span>
                <p className="text-lg font-semibold leading-snug">{example.question}</p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <span className="text-[10px] uppercase tracking-widest font-bold text-dark-primary block mb-3">
                  {answerLabel}
                </span>
                <p className="text-sm text-light-fg/70 dark:text-dark-fg/70 leading-relaxed">{example.answer}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto mt-16">
          <p className="text-lg text-light-fg/80 dark:text-dark-fg/80 font-light leading-relaxed mb-8">{closing}</p>
          <Button variant="primary" onClick={() => scrollToSection('audit-form')} className="rounded-full font-bold uppercase tracking-widest text-sm px-8 py-4 group !cursor-pointer">
            {cta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
