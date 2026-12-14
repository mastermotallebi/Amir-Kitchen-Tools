export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  logoGreen: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  shortPersianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  address: string;
  audienceNote: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'amir_kitchen_tools',
  persianName: 'فروشگاه لوازم آشپزخانه امیر',
  shortPersianName: 'لوازم آشپزخانه امیر',
  latinName: 'AMIR KITCHEN TOOLS',
  domainTitle: 'ظروف پخت‌وپز، غذاخوری، ابزار آشپزی و ملزومات جهیزیه',
  slogan: 'تنوع و زیبایی در قلب آشپزخانه شما',
  description:
    'عرضه‌کننده انواع ظروف پخت‌وپز، سرویس‌های غذاخوری و پذیرایی، ابزار کاربردی آشپزی، تجهیزات روزمره آشپزخانه و ملزومات جهیزیه برای خانواده‌ها و زوج‌های جوان با تمرکز بر کیفیت و تنوع.',
  address: 'اصفهان، خیابان عبدالرزاق، جنب بانک رفاه، فروشگاه امیر',
  audienceNote: 'مناسب خانواده‌ها، خریداران جهیزیه، عروس‌خانم‌ها و علاقه‌مندان به آشپزی',
  previewNotice:
    'پیشنمایش طراحی اختصاصی فروشگاه لوازم آشپزخانه امیر؛ محصولات، قیمتها و موجودی درج‌شده نمونهاند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/503057051_17847908445483431_4557879425780164114_n_9c7374d4.jpg`,
  palette: {
    primary: '#f6504c',
    primaryHover: '#e13c38',
    primarySoft: 'rgba(246, 80, 76, 0.12)',
    secondary: '#5a8c18',
    logoGreen: '#90cc36',
    accentGold: '#feb814',
    background: '#f7f7f7',
    surface: '#ffffff',
    surfaceAlt: '#efefef',
    text: '#2b2c2f',
    muted: '#626262',
    border: '#e3e3e3',
    dark: '#38393c',
    darkElevated: '#4f5054',
  },
  searchKeywords: [
    'سرویس قابلمه گرانیتی',
    'سرویس غذاخوری چینی',
    'ست چاقو و ابزار آشپزی',
    'اسپرسوساز خانگی',
    'ملزومات جهیزیه',
    'بانکه شیشه‌ای بامبو',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-logo-green', palette.logoGreen);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
