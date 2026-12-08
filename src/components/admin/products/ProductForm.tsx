import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { toast } from 'sonner';

import { createProductFn } from '@/server/products/product.functions';
import { productSchema } from '@/validations/products/product-schema';
import { createSlug } from '@/utils/createSlug';

import FormTitle from '#/components/ui/Form-Title';
import Button from '@/components/ui/Button';

import ProductInformation from '@/components/admin/products/form/ProductInformation';
import ProductPricingInventory from '@/components/admin/products/form/ProductPricingInventory';
import ProductCoffeeDetails from '@/components/admin/products/form/ProductCoffeeDetails';
import ProductImageUpload from '@/components/admin/products/form/ProductImageUpload';
import ProductSeo from '@/components/admin/products/form/ProductSeo';
import ProductCategory from '@/components/admin/products/form/ProductCategory';

import useAdminCategories from '@/hooks/categories/useAdminCategories';
import type { CategoryList } from '@/types/categories';

type ProductServerError = {
  success: false;
  error: {
    code: string;
    message: string;
    field?: string;
  };
};

function parseProductServerError(error: unknown): ProductServerError['error'] {
  if (!(error instanceof Error)) {
    return {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Something went wrong. Please try again.',
    };
  }

  try {
    const parsed: unknown = JSON.parse(error.message);

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'error' in parsed &&
      typeof parsed.error === 'object' &&
      parsed.error !== null &&
      'message' in parsed.error &&
      typeof parsed.error.message === 'string'
    ) {
      return parsed.error as ProductServerError['error'];
    }
  } catch {
    // The error was not a serialized server error.
  }

  return {
    code: 'INTERNAL_SERVER_ERROR',
    message: error.message || 'Something went wrong. Please try again.',
  };
}

type Props = {
  mode: 'create' | 'edit';
};

function ProductForm({ mode }: Props) {
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  const isEditMode = mode === 'edit';

  // Fetch categories.
  const categoriesQuery = useAdminCategories();
  const categories: CategoryList = categoriesQuery.data ?? [];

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
        const serverError = parseProductServerError(error);

        if (serverError.field) {
          form.setFieldMeta(serverError.field as any, (meta) => ({
            ...meta,
            errors: [serverError.message],
            isTouched: true,
          }));
        }

        toast.error('Failed to save product', {
          description: serverError.message,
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
      className="mx-auto w-full max-w-7xl"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]">
        {/* Main column */}
        <div className="min-w-0 space-y-4">
          {/* Product information */}
          <section className={sectionClass}>
            <FormTitle
              title={isEditMode ? 'Update product' : 'Create product'}
              description={
                isEditMode
                  ? 'Update the product information in your Brewly store.'
                  : 'Add a new coffee product to your Brewly store.'
              }
            />

            <ProductInformation form={form} onNameChange={handleNameChange} onSlugChange={handleSlugChange} />
          </section>

          {/* Pricing and inventory */}
          <section className={sectionClass}>
            <ProductPricingInventory form={form} />
          </section>

          {/* Coffee details */}
          <section className={sectionClass}>
            <ProductCoffeeDetails form={form} />
          </section>
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-4">
          {/* Category */}
          <section className={sectionClass}>
            <ProductCategory form={form} categories={categories} isPending={categoriesQuery.isPending} />

            {categoriesQuery.isError && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-error text-sm">Failed to load categories.</p>

                <Button
                  text="Try again"
                  type="button"
                  size="s"
                  variant="outline"
                  onClick={() => categoriesQuery.refetch()}
                />
              </div>
            )}
          </section>

          {/* Image upload */}
          <section className={sectionClass}>
            <ProductImageUpload form={form} />
          </section>

          {/* SEO */}
          <section className={sectionClass}>
            <ProductSeo form={form} />
          </section>
        </aside>
      </div>

      {/* Sticky save bar */}
      <div className="border-border bg-surface/95 sticky bottom-0 z-20 mt-5 border-t px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-5">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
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
