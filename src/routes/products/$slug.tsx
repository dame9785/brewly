import { createFileRoute } from '@tanstack/react-router';

import Button from '@/components/ui/Button';
import { useProductBySlug } from '@/hooks/products/useProductBySlug';
import { useCartStore } from '@/stores/cart.store';

// ==========================================
// PUBLIC – PRODUCT DETAILS
// ==========================================

export const Route = createFileRoute('/products/$slug')({
  component: ProductDetailsPage,
});

function ProductDetailsPage() {
  const { slug } = Route.useParams();

  const addItem = useCartStore((state) => state.addItem);

  const { data: product, isPending, isError } = useProductBySlug(slug);

  if (isPending) {
    return <p className="text-muted-foreground py-20 text-center">Loading product...</p>;
  }

  if (isError || !product) {
    return <p className="text-muted-foreground py-20 text-center">Product not found.</p>;
  }

  return (
    <section className="bg-background min-h-screen px-4 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
        {/* PRODUCT IMAGE */}
        <div className="bg-surface overflow-hidden rounded-2xl">
          <img
            src={product.imageUrl || '/images/product-placeholder.png'}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col justify-center">
          <p className="text-primary mb-3 text-sm font-semibold tracking-widest uppercase">{product.category.name}</p>

          <h1 className="text-foreground text-3xl font-bold md:text-4xl">{product.name}</h1>

          <p className="text-foreground mt-5 text-2xl font-bold">{Number(product.price).toFixed(2)} kr</p>

          <p className="text-muted-foreground mt-6 leading-relaxed">
            {product.description || 'Discover our carefully selected coffee.'}
          </p>

          {product.weightGrams && <p className="text-muted-foreground mt-6">Weight: {product.weightGrams} g</p>}

          {/* STOCK STATUS */}
          <div className="mt-6">
            {product.stock > 0 ? (
              <p className="text-sm font-medium text-green-600">In stock ({product.stock} available)</p>
            ) : (
              <p className="text-sm font-medium text-red-500">Out of stock</p>
            )}
          </div>

          {/* ADD TO CART */}
          <div className="mt-8">
            <Button
              text={product.stock > 0 ? 'Add to cart' : 'Out of stock'}
              variant="primary"
              size="l"
              disabled={product.stock <= 0}
              onClick={() =>
                addItem({
                  productId: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  imageUrl: product.imageUrl,
                  stock: product.stock,
                })
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
