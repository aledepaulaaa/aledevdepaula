import { useIntlayer } from 'react-intlayer';
import { ClipboardCheck, Rocket, Activity } from 'lucide-react';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

const stepIcons = [ClipboardCheck, Rocket, Activity];

export function HowItWorks() {
  const content = useIntlayer('howItWorks');
  if (!content) return null;
  const { title, stepLabel, steps } = content;

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeader title={title} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step: any, index: number) => {
            const Icon = stepIcons[index] ?? ClipboardCheck;
            return (
              <Card key={`step-${index}`} delay={index * 0.1} className="p-8 rounded-3xl relative">
                <span className="absolute top-6 right-8 text-6xl font-extrabold bg-gradient-to-r from-dark-primary to-dark-accent bg-clip-text text-transparent opacity-30">
                  {index + 1}
                </span>
                <div className="w-14 h-14 bg-dark-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-dark-primary dark:text-dark-accent" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-dark-primary block mb-2">
                  {stepLabel} {index + 1}
                </span>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-light-fg/70 dark:text-dark-fg/70 leading-relaxed text-sm">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
