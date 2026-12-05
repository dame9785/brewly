import { formatCurrency } from '@/utils/formatCurrency';

type Props = {
  totalPrice: number;
};

export default function CartOrderSummary({ totalPrice }: Props) {
  return (
    <aside className="border-border bg-surface h-fit rounded-2xl border p-6">
      <h2 className="text-foreground text-xl font-semibold">Order Summary</h2>

      <div className="border-border mt-6 space-y-4 border-b pb-5">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>

          <span className="text-foreground font-medium">{formatCurrency(totalPrice)} kr</span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>

          <span className="text-muted-foreground text-sm">Calculated at checkout</span>
        </div>
      </div>

      <div className="mt-5 flex justify-between">
        <span className="text-foreground font-semibold">Total</span>

        <span className="text-foreground text-xl font-bold">{formatCurrency(totalPrice)} kr</span>
      </div>

      <p className="text-muted-foreground mt-3 text-xs">
        Shipping and any applicable taxes will be calculated at checkout.
      </p>
    </aside>
  );
}
