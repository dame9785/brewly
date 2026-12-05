import { createFileRoute } from '@tanstack/react-router';

import CartItemList from '@/components/cart/CartItemList';
import CartOrderSummary from '@/components/cart/CartOrderSummary';
import EmptyCart from '@/components/cart/EmptyCart';

import { useCartStore, useCartTotalPrice } from '@/stores/cart.store';

// ==========================================
// PUBLIC – SHOPPING CART
// ==========================================

export const Route = createFileRoute('/cart')({
  component: CartPage,
});

function CartPage() {
  // STATE
  const cartItems = useCartStore((state) => state.items);

  // ACTIONS
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  // SELECTORS
  const totalPrice = useCartTotalPrice();

  return (
    <section className="bg-background min-h-screen px-4 py-16">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-primary mb-3 text-sm font-semibold tracking-widest uppercase">Your selection</p>

          <h1 className="text-foreground text-3xl font-bold md:text-4xl">Shopping Cart</h1>

          <p className="text-muted-foreground mt-3">Review your coffee selection before checkout.</p>
        </div>

        {/* EMPTY CART */}
        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* CART ITEMS */}
            <CartItemList
              items={cartItems}
              onRemove={removeItem}
              onIncrease={updateQuantity}
              onDecrease={updateQuantity}
            />

            {/* ORDER SUMMARY */}
            <CartOrderSummary totalPrice={totalPrice} />
          </div>
        )}
      </div>
    </section>
  );
}
