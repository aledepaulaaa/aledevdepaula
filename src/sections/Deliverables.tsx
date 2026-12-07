import { useIntlayer } from 'react-intlayer';
import { ScanSearch, FileText, Server, ShieldCheck } from 'lucide-react';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

const layerIcons = [ScanSearch, FileText, Server, ShieldCheck];

export function Deliverables() {
  const content = useIntlayer('deliverables');
  if (!content) return null;
  const { title, subtitle, layerLabel, layers } = content;

  return (
    <section id="deliverables" className="py-24 bg-light-bg/50 dark:bg-dark-bg/50 relative">
      <div className="container mx-auto px-6">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {layers.map((layer: any, index: number) => {
            const Icon = layerIcons[index] ?? ScanSearch;
            return (
              <Card key={`layer-${index}`} delay={index * 0.1} className="p-8 group hover:-translate-y-2 transition-transform duration-300 rounded-3xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-dark-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-dark-primary dark:text-dark-accent" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-dark-primary">
                    {layerLabel} {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4">{layer.title}</h3>
                <p className="text-light-fg/70 dark:text-dark-fg/70 leading-relaxed text-sm">{layer.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
