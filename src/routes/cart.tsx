import { createFileRoute, Link } from '@tanstack/react-router';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';

import Button from '@/components/ui/Button';
import { useCartStore, useCartTotalPrice } from '@/stores/cart.store';

// ==========================================
// PUBLIC – SHOPPING CART
// ==========================================

export const Route = createFileRoute('/cart')({
  component: CartPage,
});

function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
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
        {items.length === 0 ? (
          <div className="border-border bg-surface rounded-2xl border p-10 text-center md:p-16">
            <ShoppingCart className="text-muted-foreground mx-auto mb-5 size-12" />

            <h2 className="text-foreground text-xl font-semibold">Your cart is empty</h2>

            <p className="text-muted-foreground mt-3">Discover our coffee selection and find your new favourite.</p>

            <Link to="/" hash="products" className="mt-7 inline-block">
              <Button text="Continue shopping" variant="primary" size="m" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* CART ITEMS */}
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.productId} className="border-border bg-surface flex gap-4 rounded-2xl border p-4">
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

                        <p className="text-muted-foreground mt-1 text-sm">{Number(item.price).toFixed(2)} kr / item</p>
                      </div>

                      {/* REMOVE PRODUCT */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted-foreground cursor-pointer rounded-lg p-2 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>

                    {/* QUANTITY AND SUBTOTAL */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="border-border flex items-center gap-3 rounded-lg border p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="text-foreground hover:text-primary rounded-md p-1 transition-colors"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="text-foreground min-w-5 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          disabled={item.quantity >= item.stock}
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="text-foreground hover:text-primary rounded-md p-1 transition-colors disabled:opacity-30"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="text-foreground font-bold">{(Number(item.price) * item.quantity).toFixed(2)} kr</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* ORDER SUMMARY */}
            <aside className="border-border bg-surface h-fit rounded-2xl border p-6">
              <h2 className="text-foreground text-xl font-semibold">Order Summary</h2>

              <div className="border-border mt-6 space-y-4 border-b pb-5">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground font-medium">{totalPrice.toFixed(2)} kr</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-muted-foreground text-sm">Calculated at checkout</span>
                </div>
              </div>

              <div className="mt-5 flex justify-between">
                <span className="text-foreground font-semibold">Total</span>
                <span className="text-foreground text-xl font-bold">{totalPrice.toFixed(2)} kr</span>
              </div>

              <p className="text-muted-foreground mt-3 text-xs">
                Shipping and any applicable taxes will be calculated at checkout.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
