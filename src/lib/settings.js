import { getEntry } from 'astro:content';

const defaultGeneral = {
  siteName: 'DemirMak Endüstriyel Makine',
  companyLegalName: 'DemirMak Endüstriyel Makine A.Ş.',
  tagline: 'Yüksek Hassasiyetli Endüstriyel Üretim Sistemleri',
  logo: '/uploads/logo.svg',
  seo: {
    title: 'DemirMak Endüstriyel Makine A.Ş.',
    description: 'Endüstriyel makine ve otomasyon çözümleri.',
  },
  colors: {
    primary: '#0f172a',
    secondary: '#1e293b',
    accent: '#ea580c',
    surface: '#f8fafc',
    text: '#0f172a',
  },
  topBar: {
    phone: '',
    email: '',
    hours: '',
    address: '',
  },
  social: {},
  footer: {
    description: '',
    copyright: '© 2026 DemirMak Endüstriyel Makine A.Ş.',
  },
};

export async function getSiteSettings() {
  const entry = await getEntry('settings', 'general');
  return entry?.data ? { ...defaultGeneral, ...entry.data } : defaultGeneral;
}

export async function getHomeSettings() {
  const entry = await getEntry('settings', 'home');
  return entry?.data || {};
}

export async function getNavigation() {
  const entry = await getEntry('settings', 'navigation');
  return entry?.data?.items || [];
}
