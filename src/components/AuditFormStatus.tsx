import { CircleCheck, MessageSquare, TriangleAlert } from 'lucide-react';
import { Card } from './Card';
import { AuditStatus } from '../hooks/useAuditForm';

export interface AuditFormStatusProps {
  status: Extract<AuditStatus, 'sent' | 'whatsapp' | 'error'>;
  whatsappUrl: string | null;
  labels: any;
}

/** Tela mostrada depois do envio: sucesso por e-mail, sucesso pelo WhatsApp ou falha com WhatsApp de reserva. */
export function AuditFormStatus({ status, whatsappUrl, labels }: AuditFormStatusProps) {
  const isError = status === 'error';
  const Icon = isError ? TriangleAlert : CircleCheck;
  const hint = isError ? labels.errorHint : status === 'whatsapp' ? labels.successHint : null;

  return (
    <Card className="p-8 rounded-3xl text-center flex flex-col items-center gap-4">
      <Icon className={`w-12 h-12 ${isError ? 'text-amber-500' : 'text-emerald-500'}`} />
      <p className="text-lg font-semibold" role={isError ? 'alert' : 'status'}>
        {isError ? labels.error : labels.success}
      </p>
      {hint && <p className="text-sm text-light-fg/70 dark:text-dark-fg/70">{hint}</p>}
      {hint && whatsappUrl && (
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-500 hover:underline">
          <MessageSquare size={16} /> {labels.openWhatsapp}
        </a>
      )}
    </Card>
  );
}
