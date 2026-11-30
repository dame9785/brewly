import type { Category } from '@/generated/prisma/client';

type CategoryTableProps = {
  categories: Category[];
};

function CategoryTable({ categories }: CategoryTableProps) {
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
