// Types
import type { Category } from '@/generated/prisma/client';

// React & Routing
import { useState } from 'react';
import { useRouter, Link } from '@tanstack/react-router';

// Lucide-icons
import { Trash2, Pencil } from 'lucide-react';

// Toast sooner
import { toast } from 'sonner';

// Server functions
import { deleteCategoryFn } from '@/server/categories/category.functions';

type CategoryTableProps = {
  categories: Category[];
};

function CategoryTable({ categories }: CategoryTableProps) {
  const router = useRouter();

  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const handleDeleteCategory = async (id: number, name: string) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${name}"?`);

    if (!confirmed) return;

    try {
      setIsDeleting(id);

      await deleteCategoryFn({
        data: { id },
      });

      toast.success('Category deleted successfully!', {
        description: `${name} has been removed.`,
      });

      // Refresh route data without reloading the page.
      await router.invalidate();
    } catch (error) {
      toast.error('Failed to delete category', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="border-border bg-surface overflow-hidden rounded-xl border shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background text-foreground/70">
            <tr>
              <th className="px-5 py-4 font-medium">Image</th>
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-5 py-4 font-medium">Slug</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Created</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-border divide-y">
            {categories.length > 0 ? (
              categories.map((category) => (
                <tr key={category.id} className="hover:bg-background/60 transition-colors">
                  {/* Category image */}
                  <td className="px-5 py-3">
                    {category.imageUrl ? (
                      <img src={category.imageUrl} alt={category.name} className="h-12 w-16 rounded-md object-cover" />
                    ) : (
                      <div className="bg-background text-foreground/40 flex h-12 w-16 items-center justify-center rounded-md">
                        No image
                      </div>
                    )}
                  </td>

                  {/* Category name */}
                  <td className="text-foreground px-5 py-3 font-medium">{category.name}</td>

                  {/* Category slug */}
                  <td className="text-foreground/70 px-5 py-3">{category.slug}</td>

                  {/* Category status */}
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        category.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {category.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  {/* Created date */}
                  <td className="text-foreground/70 px-5 py-3">
                    {new Date(category.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                      {/* Edit */}
                      <Link
                        to="/admin/categories/$categoryId/edit"
                        params={{ categoryId: String(category.id) }}
                        className="text-primary hover:bg-primary/10 inline-flex items-center gap-2 rounded-md p-2 transition-colors"
                      >
                        <Pencil size={17} />
                        <span>Edit</span>
                      </Link>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(category.id, category.name)}
                        disabled={isDeleting === category.id}
                        className="text-error hover:bg-error/10 inline-flex cursor-pointer items-center gap-2 rounded-md p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Trash2 size={17} />
                        <span>{isDeleting === category.id ? 'Deleting...' : 'Delete'}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-foreground/60 px-5 py-10 text-center">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CategoryTable;
