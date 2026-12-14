import PageHeader from '#/components/layout/PageHeader';
import Button from '#/components/ui/Button';
import { getAllProductsFn } from '#/server/products/product.functions';
import { createFileRoute, useNavigate } from '@tanstack/react-router';

export const Route = createFileRoute('/admin/products/')({
  loader: async () => {
    return await getAllProductsFn();
  },
  component: ProductPage,
});

function ProductPage() {
  const navigate = useNavigate();

  const products = Route.useLoaderData();

  console.log('Products', products);

  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        eyebrow="Product management"
        title="Products"
        description="Manage and organize your Brewly products."
        action={
          <Button
            text="Create product"
            variant="primary"
            size="m"
            onClick={() => navigate({ to: '/admin/products/create' })}
          />
        }
      />

      {/* Products table */}
    </main>
  );
}
