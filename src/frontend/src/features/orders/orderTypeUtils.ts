import { OrderType } from '@/backend';

export function normalizeOrderType(orderType: OrderType | undefined | null): OrderType {
  // Default to sales for any missing or undefined order types
  if (!orderType) {
    return OrderType.sales;
  }
  return orderType;
}

export function formatOrderType(orderType: OrderType): string {
  switch (orderType) {
    case OrderType.sales:
      return 'Services';
    case OrderType.fashion:
      return 'Fashion Items';
    default:
      return 'Services';
  }
}
