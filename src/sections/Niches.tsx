import { ElementType, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useIntlayer } from 'react-intlayer';
import { ArrowRight, CircleCheck, Hotel, MessageSquareText, UtensilsCrossed } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { scrollToSection } from '../utils/scrollToSection';

export interface NicheSectionProps {
  id: string;
  icon: ElementType;
  data: any;
  questionsTitle: ReactNode;
  agentTitle: ReactNode;
  muted?: boolean;
}

function NicheSection({ id, icon: Icon, data, questionsTitle, agentTitle, muted = false }: NicheSectionProps) {
  return (
    <section id={id} className={`py-24 relative ${muted ? 'bg-light-bg/50 dark:bg-dark-bg/50' : ''}`}>
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-12"
        >
          <div className="w-14 h-14 bg-dark-primary/10 rounded-xl flex items-center justify-center mb-6">
            <Icon className="w-7 h-7 text-dark-primary dark:text-dark-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{data.title}</h2>
          <p className="text-xl text-light-fg/70 dark:text-dark-fg/70 font-light leading-relaxed">{data.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6">{questionsTitle}</h3>
            <ul className="space-y-3">
              {data.questions.map((question: any, index: number) => (
                <li key={`${id}-q-${index}`} className="flex items-start gap-3 text-sm text-light-fg/80 dark:text-dark-fg/80">
                  <MessageSquareText size={16} className="text-dark-accent shrink-0 mt-0.5" />
                  <span>{question.text}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card delay={0.1} className="p-8 rounded-3xl border-dark-primary/30 dark:border-dark-primary/30">
            <h3 className="text-xl font-bold mb-6">{agentTitle}</h3>
            <ul className="space-y-4">
              {data.agentActions.map((action: any, index: number) => (
                <li key={`${id}-a-${index}`} className="flex items-start gap-3 text-sm text-light-fg/80 dark:text-dark-fg/80 leading-relaxed">
                  <CircleCheck size={16} className="text-dark-primary shrink-0 mt-0.5" />
                  <span>
                    {action.text} {action.highlight && <strong className="font-bold text-light-fg dark:text-dark-fg">{action.highlight}</strong>}
                  </span>
                </li>
              ))}
            </ul>
            {data.trust && (
              <p className="mt-8 pt-6 border-t border-white/10 text-sm italic text-light-fg/70 dark:text-dark-fg/70 leading-relaxed">
                {data.trust}
              </p>
            )}
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button variant="primary" onClick={() => scrollToSection('audit-form')} className="rounded-full font-bold uppercase tracking-widest text-sm px-8 py-4 group !cursor-pointer">
            {data.cta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Niches() {
  const content = useIntlayer('niches');
  if (!content) return null;
  const { questionsTitle, agentTitle, hotel, restaurant } = content;

  return (
    <>
      <NicheSection id="hotelaria" icon={Hotel} data={hotel} questionsTitle={questionsTitle} agentTitle={agentTitle} />
      <NicheSection id="restaurantes" icon={UtensilsCrossed} data={restaurant} questionsTitle={questionsTitle} agentTitle={agentTitle} muted />
    </>
  );
}
