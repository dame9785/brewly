import { createFileRoute } from '@tanstack/react-router';

import CategoryForm from '@/components/admin/categories/CategoryForm';

import { getCategoryByIdFn } from '@/server/categories/category.functions';

export const Route = createFileRoute('/admin/categories/$categoryId/edit')({
  loader: async ({ params }) => {
    return await getCategoryByIdFn({
      data: {
        id: Number(params.categoryId),
      },
    });
  },
  component: EditCategoryPage,
});

function EditCategoryPage() {
  const category = Route.useLoaderData();

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <CategoryForm mode="edit" initialData={category} />
    </main>
  );
}
