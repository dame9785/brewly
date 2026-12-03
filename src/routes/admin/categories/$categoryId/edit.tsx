import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/admin/categories/$categoryId/edit')({
  component: EditCategoryPage,
});

function EditCategoryPage() {
  const { categoryId } = Route.useParams();

  return (
    <div>
      <h1>Edit category</h1>
      <p>Category ID: {categoryId}</p>
    </div>
  );
}
