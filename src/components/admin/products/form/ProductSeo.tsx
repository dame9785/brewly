import { Search } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';

// Zod validation schema
import { productSchema } from '@/validations/products/product-schema';

type Props = {
  form: any;
};

function ProductSeo({ form }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">SEO settings</h2>
        <p className="text-muted-foreground mt-1 text-sm">Optimize how your product appears in search engines.</p>
      </div>

      <div className="space-y-4">
        {/* SEO meta title */}
        <form.Field
          name="metaTitle"
          validators={{
            onBlur: productSchema.shape.metaTitle,
          }}
        >
          {(field: any) => (
            <FormField
              label="Meta title"
              htmlFor={field.name}
              icon={<Search size={16} />}
              description="A title displayed in search engine results."
              error={field.state.meta.errors.join(', ')}
            >
              <div className="space-y-1">
                <Input
                  id={field.name}
                  value={field.state.value}
                  maxLength={70}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Ethiopian Yirgacheffe Coffee | Brewly"
                />

                {/* Meta title character counter */}
                <p className="text-muted-foreground text-right text-xs">{field.state.value.length}/70 characters</p>
              </div>
            </FormField>
          )}
        </form.Field>

        {/* SEO meta description */}
        <form.Field
          name="metaDescription"
          validators={{
            onBlur: productSchema.shape.metaDescription,
          }}
        >
          {(field: any) => (
            <FormField
              label="Meta description"
              htmlFor={field.name}
              description="A short description displayed below the title in search results."
              error={field.state.meta.errors.join(', ')}
            >
              <div className="space-y-1">
                <Textarea
                  id={field.name}
                  rows={4}
                  maxLength={160}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Discover our Ethiopian Yirgacheffe coffee with floral notes, citrus acidity and a delicate body."
                />

                {/* Meta description character counter */}
                <p className="text-muted-foreground text-right text-xs">{field.state.value.length}/160 characters</p>
              </div>
            </FormField>
          )}
        </form.Field>
      </div>
    </section>
  );
}

export default ProductSeo;
