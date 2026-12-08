import { FolderOpen } from 'lucide-react';

import FormField from '@/components/ui/Form-Field';

import type { Category } from '@/types/categories';

type Props = {
  form: any;
  categories: Category[];
  isPending: boolean;
};

function ProductCategory({ form, categories, isPending }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Category</h2>
        <p className="text-muted-foreground mt-1 text-sm">Select the category for this product.</p>
      </div>

      {/* Product category */}
      <form.Field name="categoryId">
        {(field: any) => (
          <FormField
            label="Product category"
            htmlFor={field.name}
            icon={<FolderOpen size={16} />}
            error={field.state.meta.errors.join(', ')}
          >
            <select
              id={field.name}
              disabled={isPending || categories.length === 0}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">{isPending ? 'Loading categories...' : 'Select a category'}</option>

              {categories.map((category) => (
                <option key={category.id} value={String(category.id)}>
                  {category.name}
                </option>
              ))}
            </select>
          </FormField>
        )}
      </form.Field>
    </section>
  );
}

export default ProductCategory;
