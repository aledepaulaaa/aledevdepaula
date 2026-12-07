import { useState } from 'react';
import { useForm } from 'react-hook-form';

export const WHATSAPP_NUMBER = '5531983347898';

export type AuditNiche = 'hotel' | 'restaurant' | 'other';

export interface AuditFormValues {
  name: string;
  company: string;
  niche: AuditNiche | '';
  city: string;
  website: string;
  contact: string;
  message: string;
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

export function useAuditForm() {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const form = useForm<AuditFormValues>({
    defaultValues: { name: '', company: '', niche: '', city: '', website: '', contact: '', message: '' },
  });

  const onSubmit = form.handleSubmit((values) => {
    const url = buildWhatsappUrl(values);
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  return { ...form, onSubmit, whatsappUrl, isSubmitted: whatsappUrl !== null };
}
