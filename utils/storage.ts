import { QuotationData } from '@/types/quotation';

const STORAGE_KEY = 'mech-quotation-data';

export function saveQuotationData(data: QuotationData): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}

export function loadQuotationData(): QuotationData | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse stored quotation data:', e);
      }
    }
  }
  return null;
}


