import { Link } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';

import Button from '@/components/ui/Button';

export default function EmptyCart() {
  return (
    <div className="border-border bg-surface rounded-2xl border p-10 text-center md:p-16">
      <ShoppingCart className="text-muted-foreground mx-auto mb-5 size-12" />

      <h2 className="text-foreground text-xl font-semibold">Your cart is empty</h2>

      <p className="text-muted-foreground mt-3">Discover our coffee selection and find your new favourite.</p>

      <Link to="/" hash="products" className="mt-7 inline-block">
        <Button text="Continue shopping" variant="primary" size="m" />
      </Link>
    </div>
  );
}
