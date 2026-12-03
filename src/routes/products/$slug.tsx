import { createFileRoute } from '@tanstack/react-router';

import Button from '@/components/ui/Button';
import Container from '#/components/layout/Container';

import ProductGallery from '@/components/products/ProductGallery';
import ProductPrice from '@/components/products/ProductPrice';
import ProductStock from '@/components/products/ProductStock';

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
    return (
      <section className="bg-background flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading product...</p>
      </section>
    );
  }

  if (isError || !product) {
    return (
      <section className="bg-background flex min-h-screen items-center justify-center px-4">
        <p className="text-muted-foreground text-center">Product not found.</p>
      </section>
    );
  }

  return (
    <section className="bg-background min-h-screen py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="bg-surface border-border mx-auto grid w-full max-w-5xl min-w-0 gap-8 overflow-hidden rounded-3xl border p-4 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
          {/* PRODUCT IMAGE */}
          <ProductGallery imageUrl={product.imageUrl} productName={product.name} />

          {/* PRODUCT INFORMATION */}
          <div className="flex flex-col justify-center py-2 lg:py-6">
            {/* CATEGORY */}
            <p className="text-primary mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
              {product.category.name}
            </p>

            {/* NAME */}
            <h1 className="text-foreground text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* PRICE */}
            <div className="mt-6">
              <ProductPrice price={product.price} />
            </div>

            {/* DESCRIPTION */}
            <p className="text-muted-foreground mt-6 max-w-xl leading-8">
              {product.description ||
                'Discover our carefully selected coffee, chosen for its unique character and exceptional taste.'}
            </p>

            {/* PRODUCT DETAILS */}
            {product.weightGrams && (
              <div className="border-border mt-7 border-y py-5">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Weight</span>

                  <span className="text-foreground text-sm font-semibold">{product.weightGrams} g</span>
                </div>
              </div>
            )}

            {/* STOCK STATUS */}
            <div className="mt-2">
              <ProductStock stock={product.stock} />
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

            {/* ADDITIONAL INFORMATION */}
            <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
              Carefully selected coffee. Quality and flavour in every cup.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
