import CartItem from '@/components/cart/CartItem';
import type { CartItem as CartItemType } from '@/types/cart';

type Props = {
  items: CartItemType[];
  onRemove: (productId: number) => void;
  onIncrease: (productId: number, quantity: number) => void;
  onDecrease: (productId: number, quantity: number) => void;
};

export default function CartItemList({ items, onRemove, onIncrease, onDecrease }: Props) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItem
          key={item.productId}
          item={item}
          onRemove={onRemove}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}
    </div>
  );
}
