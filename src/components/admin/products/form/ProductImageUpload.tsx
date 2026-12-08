import { useState } from 'react';
import { upload } from '@vercel/blob/client';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';

import FormField from '@/components/ui/Form-Field';
import Button from '@/components/ui/Button';

type Props = {
  form: any;
};

function ProductImageUpload({ form }: Props) {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');

  // Upload product image to Vercel Blob.
  const handleImageUpload = async (file: File) => {
    try {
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

      setIsUploading(true);

      const blob = await upload(`products/${file.name}`, file, {
        access: 'public',
        handleUploadUrl: '/api/blob',
      });

      form.setFieldValue('imageUrl', blob.url);
      setSelectedFileName(file.name);

      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Image upload failed', {
        description: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Remove selected product image.
  const handleRemoveImage = () => {
    if (isUploading) return;

    form.setFieldValue('imageUrl', '');
    setSelectedFileName('');
  };

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Product image</h2>
        <p className="text-muted-foreground mt-1 text-sm">Upload a product image for your coffee.</p>
      </div>

      <form.Field name="imageUrl">
        {(field: any) => (
          <FormField
            label="Product image"
            htmlFor="productImage"
            icon={<ImagePlus size={16} />}
            error={field.state.meta.errors[0]?.message}
          >
            <div className="space-y-4">
              {/* Image preview */}
              {field.state.value && (
                <div className="relative w-fit">
                  <img
                    src={field.state.value}
                    alt="Product preview"
                    className="h-40 w-40 rounded-lg border object-cover"
                  />

                  {/* Remove image button */}
                  <Button
                    text=""
                    type="button"
                    size="s"
                    variant="primary"
                    onClick={handleRemoveImage}
                    disabled={isUploading}
                    aria-label="Remove product image"
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90 absolute -top-2 -right-2 h-9 w-9 cursor-pointer rounded-full p-0"
                  />
                </div>
              )}

              {/* Image upload */}
              <div className="flex flex-col gap-2">
                <input
                  id="productImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={isUploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                      void handleImageUpload(file);
                    }

                    e.target.value = '';
                  }}
                />

                <label htmlFor="productImage" className="w-fit">
                  <Button
                    text={isUploading ? 'Uploading image...' : 'Choose product image'}
                    type="button"
                    size="m"
                    variant="outline"
                    disabled={isUploading}
                    className="pointer-events-none"
                  />
                </label>

                {isUploading && (
                  <p className="text-muted-foreground text-sm">Please wait while your image is uploaded.</p>
                )}
              </div>

              {/* Selected image information */}
              {selectedFileName && <p className="text-muted-foreground text-sm">Selected: {selectedFileName}</p>}

              <p className="text-muted-foreground text-xs">JPEG, PNG or WebP. Maximum file size: 5 MB.</p>
            </div>
          </FormField>
        )}
      </form.Field>
    </section>
  );
}

export default ProductImageUpload;
