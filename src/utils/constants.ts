import type { NavItem } from '@/types';

export const APP_NAME = 'Next Gen Agrivoltaics';

/* ---------- Environment ---------- */
export const API_BASE_URL: string = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');
export const USE_MOCK_API: boolean = import.meta.env.VITE_USE_MOCK_API === 'true';
export const PROJECT_VIDEO_URL: string = import.meta.env.VITE_PROJECT_VIDEO_URL ?? '';

/* ---------- Routes ---------- */
export const ROUTES = {
  home: '/',
  landPartnership: '/',
  about: '/about',
  solarPower: '/solar-power',
  integratedFarming: '/integrated-farming',
  projects: '/projects',
  solutions: '/solutions',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
} as const;

/** Main navigation, in the order the design shows it. */
export const NAV_ITEMS: NavItem[] = [
  { key: 'land', label: 'Land partnership', path: ROUTES.landPartnership },
  { key: 'solar', label: 'Solar power', path: ROUTES.solarPower },
  { key: 'farming', label: 'Integrated farming', path: ROUTES.integratedFarming },
  { key: 'projects', label: 'Projects', path: ROUTES.projects },
  { key: 'contact', label: 'Contact Us', path: ROUTES.contact },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { key: 'about', label: 'About Us', path: ROUTES.about },
  { key: 'solutions', label: 'Solutions', path: ROUTES.solutions },
  { key: 'contact', label: 'Contact', path: ROUTES.contact },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { key: 'privacy', label: 'Privacy Policy', path: ROUTES.privacy },
  { key: 'terms', label: 'Terms & Conditions', path: ROUTES.terms },
];

/* Contact details as the design shows them. */
export const CONTACT = {
  phoneDisplayFooter: '+91 9444126240',
  phoneDisplayContact: '+91 9444 126 240',
  phoneHref: 'tel:+919444126240',
  emailDisplay: 'support@agrivoltaics.com',
  emailHref: 'mailto:support@agrivoltaics.com',
  address: '2972 Westheimer Rd. Santa Ana, Illinois 85486',
} as const;

/** Social links are placeholders ("#") in the design. */
export const SOCIAL_LINKS = {
  facebook: '#',
  twitter: '#',
  instagram: '#',
} as const;

export const COPYRIGHT = '@2025 Next Gen Agrivoltaics';

/* ---------- Storage ---------- */
export const STORAGE_KEYS = {
  session: 'nga.session',
  mockUsers: 'nga.mock.users',
  mockEnquiries: 'nga.mock.enquiries',
} as const;
