import { FileText, Package, Tag } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';

type Props = {
  form: any;
  onNameChange: (name: string) => void;
  onSlugChange: (slug: string) => void;
};

function ProductInformation({ form, onNameChange, onSlugChange }: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Product information</h2>

      <p className="text-muted-foreground mt-1 text-sm">Basic information about your coffee product.</p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {/* Product name */}
        <form.Field name="name">
          {(field: any) => (
            <FormField
              label="Product name"
              htmlFor={field.name}
              icon={<Package size={16} />}
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                value={field.state.value ?? ''}
                onChange={(e) => onNameChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="Ethiopian Yirgacheffe"
              />
            </FormField>
          )}
        </form.Field>

        {/* Slug */}
        <form.Field name="slug">
          {(field: any) => (
            <FormField
              label="Slug"
              htmlFor={field.name}
              icon={<Tag size={16} />}
              description="Used in the product URL."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                value={field.state.value ?? ''}
                onChange={(e) => onSlugChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="ethiopian-yirgacheffe"
              />
            </FormField>
          )}
        </form.Field>

        {/* SKU */}
        <form.Field name="sku">
          {(field: any) => (
            <FormField
              label="SKU"
              htmlFor={field.name}
              icon={<Package size={16} />}
              description="Unique product identification number."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                value={field.state.value ?? ''}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="COF-ETH-001"
              />
            </FormField>
          )}
        </form.Field>

        {/* Brand */}
        <form.Field name="brand">
          {(field: any) => (
            <FormField
              label="Brand"
              htmlFor={field.name}
              icon={<Tag size={16} />}
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                value={field.state.value ?? ''}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="Brewly Coffee"
              />
            </FormField>
          )}
        </form.Field>
      </div>

      {/* Description */}
      <form.Field name="description">
        {(field: any) => (
          <FormField
            label="Description"
            htmlFor={field.name}
            icon={<FileText size={16} />}
            description="Describe the coffee, its flavor and what makes it special."
            error={field.state.meta.errors[0]?.message}
          >
            <Textarea
              id={field.name}
              rows={5}
              value={field.state.value ?? ''}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="Describe your coffee product..."
            />
          </FormField>
        )}
      </form.Field>
    </section>
  );
}

export default ProductInformation;
