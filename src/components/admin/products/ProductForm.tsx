// React
import { useState } from 'react';

// TanStack Form & Query
import { useForm } from '@tanstack/react-form';
import { useQuery } from '@tanstack/react-query';

// Toast notifications
import { toast } from 'sonner';

// Server functions
import { createProductFn } from '@/server/products/product.functions';
import { getCategoriesFn } from '@/server/categories/category.functions';

// Zod validation
import { productSchema } from '@/validations/products/product-schema';

// Types
import type { Category } from '@/types/categories';

// Utils
import { createSlug } from '@/utils/createSlug';

// Components
import FormTitle from '#/components/ui/Form-Title';
import ProductInformation from '@/components/admin/products/form/ProductInformation';
import ProductPricingInventory from '@/components/admin/products/form/ProductPricingInventory';
import ProductCoffeeDetails from '@/components/admin/products/form/ProductCoffeeDetails';
import ProductImageUpload from '@/components/admin/products/form/ProductImageUpload';
import ProductSeo from '@/components/admin/products/form/ProductSeo';
import ProductCategory from '@/components/admin/products/form/ProductCategory';

type Props = {
  mode: 'create' | 'edit';
};

function ProductForm({ mode }: Props) {
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  // Fetch categories using TanStack Query.
  const categoriesQuery = useQuery<Category[]>({
    queryKey: ['admin', 'categories'],
    queryFn: () => getCategoriesFn(),
  });

  const categories = categoriesQuery.data ?? [];

  // Product form.
  const form = useForm({
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      sku: '',
      price: '',
      stock: '0',
      imageUrl: '',
      brand: '',
      weightGrams: '',
      originCountry: '',
      originRegion: '',
      beanType: null as 'ARABICA' | 'ROBUSTA' | 'BLEND' | 'OTHER' | null,
      roastLevel: null as 'LIGHT' | 'MEDIUM' | 'MEDIUM_DARK' | 'DARK' | null,
      processMethod: null as 'WASHED' | 'NATURAL' | 'HONEY' | 'ANAEROBIC' | 'OTHER' | null,
      tastingNotes: [] as string[],
      acidity: '',
      body: '',
      recommendedMethods: [] as string[],
      costPrice: '',
      barcode: '',
      lowStockThreshold: '5',
      metaTitle: '',
      metaDescription: '',
      categoryId: '',
      isActive: true,
      isFeatured: false,
    },

    onSubmit: async ({ value }) => {
      try {
        const validatedData = productSchema.parse(value);

        await createProductFn({
          data: validatedData,
        });

        toast.success('Product created successfully!', {
          description: `${value.name} has been added to Brewly.`,
        });

        form.reset();
        setIsSlugManuallyEdited(false);
      } catch (error) {
        toast.error('Failed to create product', {
          description: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
        });
      }
    },
  });

  // Automatically generate slug from product name.
  const handleNameChange = (name: string) => {
    form.setFieldValue('name', name);

    if (!isSlugManuallyEdited) {
      form.setFieldValue('slug', createSlug(name));
    }
  };

  // Allow manual slug editing.
  const handleSlugChange = (slug: string) => {
    form.setFieldValue('slug', slug);
    setIsSlugManuallyEdited(slug.length > 0);
  };

  return (
    <form
      className="border-border bg-surface w-full max-w-xl rounded-xl border p-6 shadow-sm sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FormTitle
        title={mode === 'create' ? 'Create product' : 'Update product'}
        description={
          mode === 'create'
            ? 'Add a new coffee product to your Brewly webshop.'
            : 'Update the information for this product. '
        }
      />

      <div className="space-y-6">
        {/* Product information */}
        <ProductInformation form={form} onNameChange={handleNameChange} onSlugChange={handleSlugChange} />

        {/* Pricing & inventory */}
        <ProductPricingInventory form={form} />

        {/* Coffee details */}
        <ProductCoffeeDetails form={form} />

        {/* Product category */}
        {categoriesQuery.isError && (
          <p className="text-destructive text-sm">Failed to load categories. Please try again.</p>
        )}

        {/* Product category */}
        <ProductCategory form={form} categories={categories} isPending={categoriesQuery.isPending} />

        {/* Product image */}
        <ProductImageUpload form={form} />

        {/* SEO settings */}
        <ProductSeo form={form} />

        {/* Submit product */}
        <div className="flex justify-end border-t pt-6">
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-w-40 items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? 'Creating product...' : 'Create product'}
              </button>
            )}
          </form.Subscribe>
        </div>
      </div>
    </form>
  );
}

export default ProductForm;
