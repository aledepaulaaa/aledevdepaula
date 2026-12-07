import { useIntlayer } from 'react-intlayer';
import { CircleCheck, Hand, Ban, FileClock, KeyRound, Database } from 'lucide-react';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

const ruleIcons = [CircleCheck, Hand, Ban, FileClock, KeyRound, Database];

export function Security() {
  const content = useIntlayer('security');
  if (!content) return null;
  const { title, subtitle, rules, disclaimer } = content;

  return (
    <section id="security" className="py-24 bg-light-bg/50 dark:bg-dark-bg/50 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((rule: any, index: number) => {
            const Icon = ruleIcons[index] ?? CircleCheck;
            return (
              <Card key={`rule-${index}`} delay={index * 0.05} className="p-6 rounded-3xl flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-dark-primary dark:text-dark-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{rule.label}</h3>
                  <p className="text-light-fg/70 dark:text-dark-fg/70 leading-relaxed text-sm">{rule.text}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="mt-12 text-center max-w-3xl mx-auto text-sm text-light-fg/60 dark:text-dark-fg/60 leading-relaxed">
          {disclaimer}
        </p>
      </div>
    </section>
  );
}
