export interface Lead {
  readonly name: string;
  readonly business: string;
  readonly phone: string;
  readonly data: string;
}

export const buildWhatsappUrl = (number: string, text?: string): string => {
  const base = `https://wa.me/${number}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};

export const buildLeadMessage = (lead: Lead): string =>
  `Hi, I'd like to get my data cleaned.\n\nName: ${lead.name}\nBusiness: ${lead.business}\nMy WhatsApp: ${lead.phone}\n\nData I have:\n${lead.data}`;
