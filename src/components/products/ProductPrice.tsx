type ProductPriceProps = {
  price: string;
};

// ==========================================
// PUBLIC – PRODUCT PRICE
// ==========================================

export default function ProductPrice({ price }: ProductPriceProps) {
  return <p className="text-foreground text-3xl font-bold tracking-tight">{Number(price).toFixed(2)} kr</p>;
}
