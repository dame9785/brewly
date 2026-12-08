import { FolderOpen } from 'lucide-react';

import FormField from '@/components/ui/Form-Field';
import Select from '@/components/ui/Select';

import type { CategoryList } from '@/types/categories';

type Props = {
  form: any;
  categories: CategoryList;
  isPending: boolean;
};

function ProductCategory({ form, categories, isPending }: Props) {
  const categoryOptions = categories.map((category) => ({
    value: String(category.id),
    label: category.name,
  }));

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Category</h2>
        <p className="text-muted-foreground mt-1 text-sm">Choose the category that best describes this product.</p>
      </div>

      <form.Field name="categoryId">
        {(field: any) => (
          <FormField
            label="Product category"
            htmlFor={field.name}
            icon={<FolderOpen size={16} />}
            error={field.state.meta.errors[0]?.message}
          >
            <Select
              id={field.name}
              name={field.name}
              value={field.state.value}
              onValueChange={field.handleChange}
              onBlur={field.handleBlur}
              options={categoryOptions}
              placeholder={isPending ? 'Loading categories...' : 'Select a category'}
              disabled={isPending || categories.length === 0}
            />
          </FormField>
        )}
      </form.Field>

      {!isPending && categories.length === 0 && (
        <p className="text-muted-foreground text-sm">
          No categories available. Create a category before adding a product.
        </p>
      )}
    </section>
  );
}

export default ProductCategory;
