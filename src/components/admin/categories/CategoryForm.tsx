// Tanstack react-form && React-router && Navigate
import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { useNavigate } from '@tanstack/react-router';

// Vercel blob client
import { upload } from '@vercel/blob/client';

// Toast sooner Popup
import { toast } from 'sonner';

// Server functions
import { createCategoryFn, updateCategoryFn, deleteCategoryImageFn } from '@/server/categories/category.functions';

import type { Category } from '@/generated/prisma/client';

// ZOD Validations schemas
import { categorySchema } from '@/validations/category/category-schema';

// Lucide-React Icons
import { Tag, Link, Image, FileText, Trash2 } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Textarea from '#/components/ui/Textarea';
import FormTitle from '@/components/ui/Form-Title';

type Props = {
  mode: 'create' | 'edit';
  initialData?: Pick<Category, 'id' | 'name' | 'slug' | 'description' | 'imageUrl' | 'isActive'>;
};

function CategoryForm({ mode, initialData }: Props) {
  const navigate = useNavigate();

  const [isUploading, setIsUploading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);

  const form = useForm({
    defaultValues: {
      name: initialData?.name ?? '',
      slug: initialData?.slug ?? '',
      description: initialData?.description ?? '',
      imageUrl: initialData?.imageUrl ?? '',
      isActive: initialData?.isActive ?? true,
    },

    validators: {
      onSubmit: categorySchema,
    },

    onSubmit: async ({ value }) => {
      try {
        if (mode === 'create') {
          // Create category.
          await createCategoryFn({
            data: value,
          });

          toast.success('Category created successfully!', {
            description: `${value.name} has been added to Brewly.`,
          });

          form.reset();
          setSelectedFileName('');

          await navigate({
            to: '/admin/products',
          });
        } else {
          // Ensure category exists before updating.
          if (!initialData) {
            throw new Error('Category data is missing.');
          }

          // Update category.
          await updateCategoryFn({
            data: {
              id: initialData.id,
              ...value,
            },
          });

          // Delete the previous image after successful update.
          if (initialData.imageUrl && initialData.imageUrl !== value.imageUrl) {
            try {
              await deleteCategoryImageFn({
                data: { url: initialData.imageUrl },
              });
            } catch {
              toast.warning('Category updated, but the previous image could not be deleted.');
            }
          }

          toast.success('Category updated successfully!', {
            description: `${value.name} has been updated.`,
          });
        }

        // Clean up newly uploaded images that are no longer used.
        await cleanupUnusedImages(value.imageUrl);

        // Redirect to categories page.
        await navigate({ to: '/admin/categories' });
      } catch (error) {
        toast.error(mode === 'create' ? 'Failed to create category' : 'Failed to update category', {
          description: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
        });
      }
    },
  });

  // Upload category image to Vercel Blob.
  // Upload a category image to Vercel Blob.
  const handleImageUpload = async (file: File) => {
    try {
      // Validate file type and size.
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

      if (!allowedTypes.includes(file.type)) {
        toast.error('Invalid image format', {
          description: 'Please upload a JPEG, PNG or WebP image.',
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image is too large', {
          description: 'Maximum image size is 5 MB.',
        });
        return;
      }

      // Keep track of the currently selected image.
      const previousImageUrl = form.getFieldValue('imageUrl');

      setIsUploading(true);

      // Upload the new image.
      const blob = await upload(`categories/${file.name}`, file, {
        access: 'public',
        handleUploadUrl: '/api/blob',
      });

      // Update the form with the new image.
      form.setFieldValue('imageUrl', blob.url);
      setSelectedFileName(file.name);

      // Track the newly uploaded image.
      setUploadedImageUrls((previous) => [...previous, blob.url]);

      // Delete the previous image only if it was uploaded during this editing session.
      if (previousImageUrl && previousImageUrl !== initialData?.imageUrl) {
        try {
          await deleteCategoryImageFn({
            data: { url: previousImageUrl },
          });

          setUploadedImageUrls((previous) => previous.filter((url) => url !== previousImageUrl));
        } catch {
          toast.warning('New image uploaded, but the previous temporary image could not be deleted.');
        }
      }

      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Image upload failed', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Delete uploaded images that are no longer used.
  const cleanupUnusedImages = async (currentImageUrl: string) => {
    const unusedImages = uploadedImageUrls.filter((url) => url !== currentImageUrl);

    for (const url of unusedImages) {
      try {
        await deleteCategoryImageFn({
          data: { url },
        });
      } catch {
        console.error('Failed to delete unused category image:', url);
      }
    }

    setUploadedImageUrls((previous) => previous.filter((url) => !unusedImages.includes(url)));
  };

  // Remove category image from Vercel Blob.
  const handleRemoveImage = () => {
    form.setFieldValue('imageUrl', '');
    setSelectedFileName('');

    toast.success('Image removed from category.');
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
        title={mode === 'create' ? 'Create category' : 'Edit category'}
        description={
          mode === 'create' ? 'Add a new category to your Brewly webshop.' : 'Update the information for this category.'
        }
      />

      {/* Category name */}
      <form.Field name="name">
        {(field) => (
          <FormField
            label="Category name"
            htmlFor="name"
            icon={<Tag size={18} />}
            error={field.state.meta.errors[0]?.message}
          >
            <Input
              id="name"
              type="text"
              placeholder="e.g. Coffee"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          </FormField>
        )}
      </form.Field>

      {/* Category slug */}
      <form.Field name="slug">
        {(field) => (
          <FormField
            label="Slug"
            htmlFor="slug"
            icon={<Link size={18} />}
            error={field.state.meta.errors[0]?.message}
            description="Used in the category URL, e.g. coffee."
          >
            <Input
              id="slug"
              type="text"
              placeholder="e.g. coffee"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          </FormField>
        )}
      </form.Field>

      {/* Category description */}
      <form.Field name="description">
        {(field) => (
          <FormField
            label="Description"
            htmlFor="description"
            icon={<FileText size={18} />}
            error={field.state.meta.errors[0]?.message}
          >
            <Textarea
              id="description"
              rows={4}
              maxLength={500}
              placeholder="Describe this category..."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              className="border-border bg-background text-foreground focus:border-primary w-full resize-y rounded-md border px-3 py-2 text-sm transition outline-none"
            />
          </FormField>
        )}
      </form.Field>

      {/* Category image upload */}
      <form.Field name="imageUrl">
        {(field) => (
          <FormField
            label="Category image"
            htmlFor="imageUrl"
            icon={<Image size={18} />}
            error={field.state.meta.errors[0]?.message}
            description="Upload a JPEG, PNG or WebP image. Maximum size: 5 MB."
          >
            <Input
              id="imageUrl"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={isUploading}
              onChange={async (e) => {
                const file = e.target.files?.[0];

                if (file) {
                  await handleImageUpload(file);
                }

                e.target.value = '';
              }}
            />

            {selectedFileName && (
              <p className="text-foreground/70 mt-2 text-sm">
                Selected file: <span className="font-medium">{selectedFileName}</span>
              </p>
            )}

            {isUploading && <p className="text-foreground/70 mt-2 text-sm">Uploading image...</p>}

            {/* Image preview */}
            {field.state.value && (
              <label htmlFor="imageUrl" className="group relative mt-3 block cursor-pointer overflow-hidden rounded-lg">
                <img
                  src={field.state.value}
                  alt="Category preview"
                  className="border-border h-40 w-full rounded-lg border object-cover transition-opacity group-hover:opacity-70"
                />

                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Click to change image
                </span>
              </label>
            )}

            {field.state.value && (
              <button
                type="button"
                onClick={handleRemoveImage}
                disabled={isUploading}
                className="mt-2 inline-flex cursor-pointer items-center gap-2 text-sm text-red-600 transition-colors hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={16} />
                Remove image
              </button>
            )}
          </FormField>
        )}
      </form.Field>

      {/* Active status */}
      <form.Field name="isActive">
        {(field) => (
          <label className="mt-4 flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={field.state.value}
              onChange={(e) => field.handleChange(e.target.checked)}
              className="accent-primary h-4 w-4"
            />

            <span className="text-foreground text-sm font-medium">Active category</span>
          </label>
        )}
      </form.Field>

      {/* Submit button */}
      <div className="mt-6 flex gap-2">
        <form.Subscribe
          selector={(state) => ({
            canSubmit: state.canSubmit,
            isSubmitting: state.isSubmitting,
          })}
        >
          {({ canSubmit, isSubmitting }) => (
            <Button
              text={
                isUploading
                  ? 'Uploading image...'
                  : isSubmitting
                    ? mode === 'create'
                      ? 'Creating category...'
                      : 'Updating category...'
                    : mode === 'create'
                      ? 'Create category'
                      : 'Update category'
              }
              type="submit"
              variant="primary"
              size="s"
              disabled={!canSubmit || isSubmitting || isUploading}
            />
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}

export default CategoryForm;
