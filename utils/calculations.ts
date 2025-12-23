import { QuotationData } from '@/types/quotation';

export function calculateSubtotal(data: QuotationData): number {
  return data.lineItems.reduce((sum, item) => {
    const price = item.price || 0;
    const quantity = (item.useQuantity && item.quantity) ? item.quantity : 1;
    return sum + (price * quantity);
  }, 0);
}

export function calculateTotal(data: QuotationData): number {
  return calculateSubtotal(data);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}


