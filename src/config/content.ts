export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface Service {
  readonly title: string;
  readonly text: string;
}

export interface Stat {
  readonly value: string;
  readonly label: string;
  readonly highlight: boolean;
}

export interface PriceRow {
  readonly range: string;
  readonly price: string;
  readonly highlight: boolean;
}

export interface FooterColumn {
  readonly heading: string;
  readonly links: readonly NavLink[];
}

export type FieldKind = 'text' | 'tel' | 'textarea';

export interface FormField {
  readonly name: string;
  readonly label: string;
  readonly kind: FieldKind;
  readonly placeholder: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'What We Do', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: readonly Stat[] = [
  { value: '60%', label: 'of real estate leads never get a second follow-up', highlight: true },
  { value: '3×', label: 'more revenue from recovered leads vs new ad spend', highlight: false },
  { value: '1 day', label: 'turnaround on full lead list cleanup', highlight: false },
  { value: 'PKR 0', label: 'extra ad budget needed', highlight: true },
];

export const SERVICES: readonly Service[] = [
  {
    title: 'Lead Recovery & Cleanup',
    text: 'We take your raw scattered lead data from any source and clean it. Duplicates removed, contacts classified, sources identified, priority assigned.',
  },
  {
    title: 'Lead Classification',
    text: 'Every lead gets a status — hot, warm, cold, dead, no response — with age tagging. New, week ago, month ago, year ago.',
  },
  {
    title: 'Source Analytics',
    text: 'We show you which platform is sending your best leads — Zameen, OLX, WhatsApp, referral, Facebook. So you know where to put your money next.',
  },
  {
    title: 'One Page Lead Form',
    text: 'A clean tight form for your website that captures leads properly from day one. Feeds directly into a structured sheet. No more messy WhatsApp dumps.',
  },
  {
    title: 'One Page Website',
    text: 'A fast clean hosted page for your office. Professional enough to send when someone asks for your website. Monthly hosting included.',
  },
];

export const STACK_TAGS: readonly string[] = ['Python', 'Pandas', 'HTTP verification', 'Excel output'];

export const PRICING: readonly PriceRow[] = [
  { range: '500 – 1,000 rows', price: 'PKR 15,000', highlight: false },
  { range: '1,000 – 2,000 rows', price: 'PKR 25,000', highlight: false },
  { range: '2,000 – 3,000 rows', price: 'PKR 35,000', highlight: false },
  { range: '3,000 – 5,000 rows', price: 'PKR 50,000', highlight: false },
  { range: '5,000+ rows', price: 'PKR 75,000+', highlight: true },
];

export const FORM_FIELDS: readonly FormField[] = [
  { name: 'name', label: 'Your Name', kind: 'text', placeholder: 'Ahmed Khan' },
  { name: 'business', label: 'Business Name', kind: 'text', placeholder: 'Your real estate office' },
  { name: 'phone', label: 'WhatsApp Number', kind: 'tel', placeholder: '+92 300 0000000' },
  {
    name: 'data',
    label: 'What data do you have?',
    kind: 'textarea',
    placeholder: 'WhatsApp exports, Excel sheets, OLX leads, Zameen inquiries — describe what you have',
  },
];

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Lead Recovery', href: '#services' },
      { label: 'Lead Classification', href: '#services' },
      { label: 'Source Analytics', href: '#services' },
      { label: 'Lead Form', href: '#services' },
      { label: 'One Page Site', href: '#services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Our Pipeline', href: '#pipeline' },
    ],
  },
];
