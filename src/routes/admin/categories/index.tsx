import { createFileRoute, useNavigate } from '@tanstack/react-router';

import CategoryTable from '@/components/admin/categories/CategoryTable';
import { getCategoriesFn } from '@/server/categories/category.functions';
import PageHeader from '@/components/layout/PageHeader';
import Button from '#/components/ui/Button';
import { Tag } from 'lucide-react';

export const Route = createFileRoute('/admin/categories/')({
  loader: async () => {
    return await getCategoriesFn();
  },
  component: CategoriesPage,
});

function CategoriesPage() {
  const navigate = useNavigate();
  const categories = Route.useLoaderData();

  return (
    <main className="container mx-auto px-4 py-8">
      {/* /Header */}
      <PageHeader
        eyebrow="Product management"
        title="Categories"
        description="Manage and organize your Brewly product categories."
        action={
          <Button
            text="Create category"
            variant="primary"
            size="m"
            onClick={() => navigate({ to: '/admin/categories/create' })}
          />
        }
        meta={
          <>
            <Tag size={15} className="text-accent" />
            {categories.length} {categories.length === 1 ? 'category' : 'categories'} registered
          </>
        }
      />

      {/* /Categories table */}
      <CategoryTable categories={categories} />
    </main>
  );
}
