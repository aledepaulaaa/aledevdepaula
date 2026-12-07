import { ReactNode } from 'react';
import { CircleCheck, MessageSquare, Send } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { useAuditForm } from '../hooks/useAuditForm';

export interface AuditFormProps {
  labels: any;
}

const inputClass = 'w-full rounded-xl px-4 py-3 bg-white/60 dark:bg-black/30 border border-light-fg/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-dark-primary/50 text-sm';

/** Converte um nó do Intlayer em texto puro (necessário em atributos e <option>). */
const toText = (node: any): string => node?.value ?? String(node ?? '');

interface FieldProps {
  id: string;
  label: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}

function Field({ id, label, error, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-xs uppercase tracking-widest font-bold mb-2 text-light-fg/70 dark:text-dark-fg/70">
        {label}
      </label>
      {children}
      {error && <p role="alert" className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function AuditForm({ labels }: AuditFormProps) {
  const { register, onSubmit, formState: { errors }, isSubmitted, whatsappUrl } = useAuditForm();
  const required = { required: true };

  if (isSubmitted) {
    return (
      <Card className="p-8 rounded-3xl text-center flex flex-col items-center gap-4" >
        <CircleCheck className="w-12 h-12 text-emerald-500" />
        <p className="text-lg font-semibold" role="status">{labels.success}</p>
        <p className="text-sm text-light-fg/70 dark:text-dark-fg/70">{labels.successHint}</p>
        <a href={whatsappUrl ?? '#'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-500 hover:underline">
          <MessageSquare size={16} /> {labels.openWhatsapp}
        </a>
      </Card>
    );
  }

  return (
    <Card className="p-8 rounded-3xl">
      <h3 className="text-2xl font-bold mb-6">{labels.title}</h3>
      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field id="audit-name" label={labels.name} error={errors.name && labels.required}>
          <input id="audit-name" autoComplete="name" className={inputClass} aria-invalid={!!errors.name} {...register('name', required)} />
        </Field>
        <Field id="audit-company" label={labels.company} error={errors.company && labels.required}>
          <input id="audit-company" autoComplete="organization" className={inputClass} aria-invalid={!!errors.company} {...register('company', required)} />
        </Field>
        <Field id="audit-niche" label={labels.niche} error={errors.niche && labels.required}>
          <select id="audit-niche" className={inputClass} aria-invalid={!!errors.niche} {...register('niche', required)}>
            <option value="">{toText(labels.nicheSelect)}</option>
            <option value="hotel">{toText(labels.nicheHotel)}</option>
            <option value="restaurant">{toText(labels.nicheRestaurant)}</option>
            <option value="other">{toText(labels.nicheOther)}</option>
          </select>
        </Field>
        <Field id="audit-city" label={labels.city} error={errors.city && labels.required}>
          <input id="audit-city" autoComplete="address-level2" className={inputClass} aria-invalid={!!errors.city} {...register('city', required)} />
        </Field>
        <Field id="audit-website" label={labels.website}>
          <input id="audit-website" type="url" inputMode="url" placeholder="https://" className={inputClass} {...register('website')} />
        </Field>
        <Field id="audit-contact" label={labels.contact} error={errors.contact && labels.required}>
          <input id="audit-contact" className={inputClass} aria-invalid={!!errors.contact} {...register('contact', required)} />
        </Field>
        <Field id="audit-message" label={labels.message} className="md:col-span-2">
          <textarea id="audit-message" rows={4} className={inputClass} {...register('message')} />
        </Field>
        <div className="md:col-span-2 flex flex-col gap-4">
          <Button type="submit" variant="primary" className="rounded-full font-bold uppercase tracking-widest text-sm px-8 py-4 !cursor-pointer self-start">
            <Send className="w-4 h-4" /> {labels.submit}
          </Button>
          <p className="text-xs text-light-fg/60 dark:text-dark-fg/60 leading-relaxed">{labels.privacy}</p>
        </div>
      </form>
    </Card>
  );
}
