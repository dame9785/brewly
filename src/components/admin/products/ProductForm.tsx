import { useState } from 'react';

import { useForm } from '@tanstack/react-form';
import { useQuery } from '@tanstack/react-query';

import { toast } from 'sonner';

import { createProductFn } from '@/server/products/product.functions';
import { getCategoriesFn } from '@/server/categories/category.functions';

import { productSchema } from '@/validations/products/product-schema';

import type { Category } from '@/types/categories';

import { createSlug } from '@/utils/createSlug';

import FormTitle from '#/components/ui/Form-Title';
import Button from '@/components/ui/Button';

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

  const isEditMode = mode === 'edit';

  // Fetch categories.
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

    // Zod validation integrated with TanStack Form.
    validators: {
      onSubmit: productSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        await createProductFn({
          data: value,
        });

        toast.success('Product created successfully!', {
          description: `${value.name} has been added to Brewly.`,
        });

        form.reset();
        setIsSlugManuallyEdited(false);
      } catch (error) {
        toast.error('Failed to save product', {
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

  // Shared section styling.
  const sectionClass = 'min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-5';

  return (
    <form
      className="mx-auto w-full max-w-6xl"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      {/* Page heading */}
      <div className="mb-5">
        <FormTitle
          title={isEditMode ? 'Update product' : 'Create product'}
          description={
            isEditMode
              ? 'Update the product information in your Brewly store.'
              : 'Add a new coffee product to your Brewly store.'
          }
        />
      </div>

      {/* Form sections */}
      <div className="space-y-4">
        {/* Product information */}
        <section className={sectionClass}>
          <ProductInformation form={form} onNameChange={handleNameChange} onSlugChange={handleSlugChange} />
        </section>

        {/* Pricing and category */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <section className={sectionClass}>
            <ProductPricingInventory form={form} />
          </section>

          <section className={sectionClass}>
            <ProductCategory form={form} categories={categories} isPending={categoriesQuery.isPending} />

            {categoriesQuery.isError && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-error text-sm">Failed to load categories.</p>

                <button
                  type="button"
                  onClick={() => categoriesQuery.refetch()}
                  className="text-primary text-sm font-medium hover:underline"
                >
                  Try again
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Coffee details */}
        <section className={sectionClass}>
          <ProductCoffeeDetails form={form} />
        </section>

        {/* Image and SEO */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <section className={sectionClass}>
            <ProductImageUpload form={form} />
          </section>

          <section className={sectionClass}>
            <ProductSeo form={form} />
          </section>
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="border-border bg-surface/95 sticky bottom-0 z-20 mt-5 border-t px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-5">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
          <p className="text-muted-foreground hidden text-sm sm:block">
            {isEditMode ? 'Remember to save your changes.' : 'Review your product before publishing.'}
          </p>

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button
                text={isSubmitting ? 'Saving...' : isEditMode ? 'Update product' : 'Create product'}
                type="submit"
                size="m"
                variant="primary"
                disabled={isSubmitting}
                className="w-full sm:ml-auto sm:w-auto"
              />
            )}
          </form.Subscribe>
        </div>
      </div>
    </form>
  );
}

export default ProductForm;
