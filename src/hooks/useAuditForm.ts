import { useState } from 'react';
import { useForm } from 'react-hook-form';

export const WHATSAPP_NUMBER = '5531983347898';

/** URL do Google Apps Script (veja integrations/google-apps-script/README.md). Vazio = só WhatsApp. */
export const LEADS_ENDPOINT: string = import.meta.env.VITE_LEADS_ENDPOINT ?? '';

export type AuditNiche = 'hotel' | 'restaurant' | 'other';

/** idle: preenchendo · sending: enviando · sent: chegou no e-mail · whatsapp: enviado pelo WhatsApp · error: falhou */
export type AuditStatus = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error';

export interface AuditFormValues {
  name: string;
  company: string;
  niche: AuditNiche | '';
  city: string;
  website: string;
  contact: string;
  message: string;
  /** Campo armadilha: fica invisível e só robôs preenchem. */
  hp: string;
}

const nicheLabels: Record<AuditNiche, string> = {
  hotel: 'Hotel / pousada',
  restaurant: 'Restaurante',
  other: 'Outro',
};

export function buildAuditMessage(values: AuditFormValues): string {
  const lines = [
    'Olá, Alexandre! Quero pedir a auditoria de visibilidade para IA.',
    '',
    `Nome: ${values.name}`,
    `Empresa: ${values.company}`,
    `Nicho: ${values.niche ? nicheLabels[values.niche] : '-'}`,
    `Cidade: ${values.city}`,
    `Site atual: ${values.website || '-'}`,
    `Contato: ${values.contact}`,
    `O que quero que a IA responda certo: ${values.message || '-'}`,
  ];
  return lines.join('\n');
}

export function buildWhatsappUrl(values: AuditFormValues): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(buildAuditMessage(values))}`;
}

/**
 * Envia o pedido ao Apps Script. O corpo vai como text/plain para evitar o
 * preflight de CORS, que o Apps Script não responde.
 */
export async function sendLead(values: AuditFormValues, locale: string): Promise<boolean> {
  const response = await fetch(LEADS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...values, locale }),
  });
  if (!response.ok) return false;
  const result = await response.json().catch(() => null);
  return result?.ok === true;
}

export function useAuditForm(locale: string) {
  const [status, setStatus] = useState<AuditStatus>('idle');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const form = useForm<AuditFormValues>({
    defaultValues: { name: '', company: '', niche: '', city: '', website: '', contact: '', message: '', hp: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const url = buildWhatsappUrl(values);
    setWhatsappUrl(url);

    if (!LEADS_ENDPOINT) {
      setStatus('whatsapp');
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    setStatus('sending');
    try {
      setStatus((await sendLead(values, locale)) ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  });

  return { ...form, onSubmit, status, whatsappUrl };
}
