import { FolderOpen } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Select from '@/components/ui/Select';

// Types
import type { Category } from '@/types/categories';

// Zod validation schema
import { productSchema } from '@/validations/products/product-schema';

type Props = {
  form: any;
  categories: Category[];
  isPending: boolean;
};

function ProductCategory({ form, categories, isPending }: Props) {
  const options = categories.map((category) => ({
    value: String(category.id),
    label: category.name,
  }));

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Category</h2>
        <p className="text-muted-foreground mt-1 text-sm">Select the category for this product.</p>
      </div>

      <form.Field
        name="categoryId"
        validators={{
          onBlur: productSchema.shape.categoryId,
        }}
      >
        {(field: any) => (
          <FormField
            label="Product category"
            htmlFor={field.name}
            icon={<FolderOpen size={16} />}
            error={field.state.meta.errors.join(', ')}
          >
            <Select
              id={field.name}
              name={field.name}
              value={field.state.value}
              onValueChange={field.handleChange}
              onBlur={field.handleBlur}
              options={options}
              placeholder={isPending ? 'Loading categories...' : 'Select a category'}
              disabled={isPending || categories.length === 0}
            />
          </FormField>
        )}
      </form.Field>
    </section>
  );
}

export default ProductCategory;
