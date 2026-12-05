import { Link } from '@tanstack/react-router';
import { Trash2 } from 'lucide-react';

import CartQuantitySelector from '@/components/cart/CartQuantitySelector';
import type { CartItem as CartItemType } from '@/types/cart';
import { formatCurrency } from '@/utils/formatCurrency';

type Props = {
  item: CartItemType;
  onRemove: (productId: number) => void;
  onIncrease: (productId: number, quantity: number) => void;
  onDecrease: (productId: number, quantity: number) => void;
};

export default function CartItem({ item, onRemove, onIncrease, onDecrease }: Props) {
  return (
    <article className="border-border bg-surface flex gap-4 rounded-2xl border p-4">
      {/* PRODUCT IMAGE */}
      <img
        src={item.imageUrl || '/images/product-placeholder.png'}
        alt={item.name}
        className="size-24 rounded-xl object-cover sm:size-32"
      />

      {/* PRODUCT INFORMATION */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              to="/products/$slug"
              params={{ slug: item.slug }}
              className="text-foreground hover:text-primary font-semibold"
            >
              {item.name}
            </Link>

            <p className="text-muted-foreground mt-1 text-sm">{formatCurrency(item.price)} / item</p>
          </div>

          {/* REMOVE PRODUCT */}
          <button
            type="button"
            onClick={() => onRemove(item.productId)}
            aria-label={`Remove ${item.name}`}
            className="text-muted-foreground hover:bg-error/10 hover:text-error cursor-pointer rounded-lg p-2 transition-colors"
          >
            <Trash2 size={19} />
          </button>
        </div>

        {/* QUANTITY AND SUBTOTAL */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CartQuantitySelector
            quantity={item.quantity}
            stock={item.stock}
            onIncrease={() => onIncrease(item.productId, item.quantity + 1)}
            onDecrease={() => onDecrease(item.productId, item.quantity - 1)}
          />

          <p className="text-foreground font-bold">{formatCurrency(Number(item.price) * item.quantity)}</p>
        </div>
      </div>
    </article>
  );
}
