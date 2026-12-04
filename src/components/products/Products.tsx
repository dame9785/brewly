import { Link } from '@tanstack/react-router';

import { useProducts } from '@/hooks/products/useProducts';

// Skelleton
import ProductSkeleton from '@/components/products/ProductSkeleton';

// ==========================================
// PUBLIC – PRODUCT DISPLAY
// ==========================================

export default function Products() {
  const { data: products, isPending, isError } = useProducts();

  return (
    <section id="products" className="bg-background scroll-mt-24 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-primary mb-3 text-sm font-semibold tracking-[0.2em] uppercase">Discover Brewly</p>

          <h2 className="text-foreground text-3xl font-bold md:text-4xl">Our Products</h2>

          <p className="text-muted-foreground mx-auto mt-4 max-w-2xl">
            Explore our carefully selected coffee products and everything you need for your perfect coffee experience.
          </p>
        </div>

        {isPending ? (
          <ProductSkeleton />
        ) : isError ? (
          <div className="border-border bg-surface rounded-2xl border p-10 text-center">
            <p className="text-foreground">Could not load products. Please try again later.</p>
          </div>
        ) : products.length === 0 ? (
          <div className="border-border bg-surface mx-auto max-w-2xl rounded-2xl border p-10 text-center shadow-sm md:p-14">
            <div className="bg-surface-muted mx-auto mb-6 flex size-16 items-center justify-center rounded-full text-3xl">
              ☕
            </div>

            <h3 className="text-foreground text-xl font-semibold">Something brewing soon</h3>

            <p className="text-muted-foreground mx-auto mt-3 max-w-md leading-relaxed">
              Our coffee selection is currently being prepared. Check back soon to discover our products.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.id}
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="group border-border bg-surface focus-visible:ring-primary overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:ring-2 focus-visible:outline-none"
              >
                {/* PRODUCT IMAGE */}
                <img
                  src={product.imageUrl || '/images/product-placeholder.png'}
                  alt={product.name}
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* PRODUCT INFORMATION */}
                <div className="space-y-2 p-4">
                  <p className="text-muted-foreground text-sm">{product.category.name}</p>

                  <h3 className="text-foreground group-hover:text-primary font-semibold">{product.name}</h3>

                  <p className="text-foreground font-bold">{Number(product.price).toFixed(2)} kr</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
