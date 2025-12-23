export function calculateValidUntil(option: string, baseDate?: Date): string {
  const base = baseDate || new Date();
  const result = new Date(base);

  switch (option) {
    case '1 day':
      result.setDate(base.getDate() + 1);
      break;
    case '3 days':
      result.setDate(base.getDate() + 3);
      break;
    case '1 week':
      result.setDate(base.getDate() + 7);
      break;
    case '1 month':
      result.setMonth(base.getMonth() + 1);
      break;
    default:
      return '-';
  }

  const month = result.toLocaleDateString('en-US', { month: 'short' });
  const day = result.getDate().toString().padStart(2, '0');
  const year = result.getFullYear();
  return `${month} ${day}, ${year}`;
}

export const validUntilOptions = ['1 day', '3 days', '1 week', '1 month'] as const;

