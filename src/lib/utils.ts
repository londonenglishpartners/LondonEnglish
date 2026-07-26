import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Currency formatting
export function formatCurrency(amount: number, currency: string, locale: string = 'fr-FR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

// Date formatting
export function formatDate(date: Date | string, locale: string = 'fr-FR'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatDateTime(date: Date | string, locale: string = 'fr-FR'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

// Phone number formatting for African countries
export function formatPhoneNumber(phone: string, country: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  
  switch (country) {
    case 'CI': // Côte d'Ivoire
      return cleanPhone.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
    case 'SN': // Senegal
    case 'CM': // Cameroon
    case 'ML': // Mali
    case 'BF': // Burkina Faso
      return cleanPhone.replace(/(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');
    default:
      return cleanPhone;
  }
}

// Price conversion (EUR to local currency)
export function convertPrice(eurPrice: number, country: string): { amount: number; currency: string; symbol: string } {
  const rates: Record<string, { rate: number; currency: string; symbol: string }> = {
    CI: { rate: 655.957, currency: 'XOF', symbol: 'CFA' },
    SN: { rate: 655.957, currency: 'XOF', symbol: 'CFA' },
    CM: { rate: 655.957, currency: 'XAF', symbol: 'CFA' },
    ML: { rate: 655.957, currency: 'XOF', symbol: 'CFA' },
    BF: { rate: 655.957, currency: 'XOF', symbol: 'CFA' },
  };

  const rate = rates[country] || { rate: 655.957, currency: 'XOF', symbol: 'CFA' };
  return {
    amount: Math.round(eurPrice * rate.rate),
    currency: rate.currency,
    symbol: rate.symbol,
  };
}

// Course level display names
export function getLevelDisplayName(level: string, language: 'fr' | 'en' = 'fr'): string {
  const levels: Record<string, { fr: string; en: string }> = {
    A1: { fr: 'Débutant (A1)', en: 'Beginner (A1)' },
    A2: { fr: 'Élémentaire (A2)', en: 'Elementary (A2)' },
    B1: { fr: 'Intermédiaire (B1)', en: 'Intermediate (B1)' },
    B2: { fr: 'Intermédiaire Avancé (B2)', en: 'Upper Intermediate (B2)' },
    C1: { fr: 'Avancé (C1)', en: 'Advanced (C1)' },
    C2: { fr: 'Maîtrise (C2)', en: 'Mastery (C2)' },
  };

  return levels[level]?.[language] || level;
}

// Course type display names
export function getCourseTypeDisplayName(type: string, language: 'fr' | 'en' = 'fr'): string {
  const types: Record<string, { fr: string; en: string }> = {
    GENERAL: { fr: 'Anglais Général', en: 'General English' },
    BUSINESS: { fr: 'Anglais des Affaires', en: 'Business English' },
    TEACHER_UPSKILLING: { fr: 'Perfectionnement Enseignant', en: 'Teacher Upskilling' },
  };

  return types[type]?.[language] || type;
}

// Country list for African markets
export function getAfricanCountries(): Array<{ code: string; name: string; nameFr: string; currency: string }> {
  return [
    { code: 'CI', name: 'Ivory Coast', nameFr: "Côte d'Ivoire", currency: 'XOF' },
    { code: 'SN', name: 'Senegal', nameFr: 'Sénégal', currency: 'XOF' },
    { code: 'CM', name: 'Cameroon', nameFr: 'Cameroun', currency: 'XAF' },
    { code: 'ML', name: 'Mali', nameFr: 'Mali', currency: 'XOF' },
    { code: 'BF', name: 'Burkina Faso', nameFr: 'Burkina Faso', currency: 'XOF' },
  ];
}

// Mobile money providers by country
export function getMobileMoneyProviders(country: string): Array<{ id: string; name: string; nameFr: string }> {
  const providers: Record<string, Array<{ id: string; name: string; nameFr: string }>> = {
    CI: [
      { id: 'orange_money_ci', name: 'Orange Money', nameFr: 'Orange Money' },
      { id: 'mtn_money_ci', name: 'MTN Mobile Money', nameFr: 'MTN Mobile Money' },
      { id: 'wave_ci', name: 'Wave', nameFr: 'Wave' },
    ],
    SN: [
      { id: 'orange_money_sn', name: 'Orange Money', nameFr: 'Orange Money' },
      { id: 'wave_sn', name: 'Wave', nameFr: 'Wave' },
      { id: 'free_money_sn', name: 'Free Money', nameFr: 'Free Money' },
    ],
    CM: [
      { id: 'orange_money_cm', name: 'Orange Money', nameFr: 'Orange Money' },
      { id: 'mtn_money_cm', name: 'MTN Mobile Money', nameFr: 'MTN Mobile Money' },
    ],
    ML: [
      { id: 'orange_money_ml', name: 'Orange Money', nameFr: 'Orange Money' },
    ],
    BF: [
      { id: 'orange_money_bf', name: 'Orange Money', nameFr: 'Orange Money' },
    ],
  };

  return providers[country] || providers['CI'];
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone number (African format)
export function isValidPhone(phone: string, country: string): boolean {
  const patterns: Record<string, RegExp> = {
    CI: /^\+225\s?(0\d{9}|\d{9})$/, // +225 0123456789 or 0123456789
    SN: /^\+221\s?(7\d{8}|\d{8})$/,  // +221 701234567 or 701234567
    CM: /^\+237\s?(6\d{8}|\d{8})$/,  // +237 612345678 or 612345678
    ML: /^\+223\s?(\d{8})$/,         // +223 12345678
    BF: /^\+226\s?(\d{8})$/,         // +226 12345678
  };

  const pattern = patterns[country];
  if (!pattern) return /^\+?[\d\s-]{8,}$/.test(phone);
  return pattern.test(phone);
}

// Generate booking reference
export function generateBookingReference(): string {
  const prefix = 'LEP';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

// Slugify text
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 100);
}
