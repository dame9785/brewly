import { formatCurrency } from '@/utils/formatCurrency';

type ProductPriceProps = {
  price: string;
};

// ==========================================
// PUBLIC – PRODUCT PRICE
// ==========================================

export default function ProductPrice({ price }: ProductPriceProps) {
  return <p className="text-foreground text-3xl font-bold tracking-tight">{formatCurrency(price)}</p>;
}
