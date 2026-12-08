import { Barcode, Coins, Package, Scale, Warehouse } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Input from '@/components/ui/Input';

type Props = {
  form: any;
};

function ProductPricingInventory({ form }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Pricing & Inventory</h2>
        <p className="text-muted-foreground mt-1 text-sm">Manage product pricing, stock and inventory information.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Selling price - Required */}
        <form.Field name="price">
          {(field: any) => (
            <FormField
              label="Selling price"
              htmlFor={field.name}
              icon={<Coins size={16} />}
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                type="number"
                min="0"
                step="0.01"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="149.00"
              />
            </FormField>
          )}
        </form.Field>

        {/* Cost price - Optional */}
        <form.Field name="costPrice">
          {(field: any) => (
            <FormField
              label="Cost price"
              htmlFor={field.name}
              icon={<Coins size={16} />}
              description="Your purchase cost per product. Optional."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                type="number"
                min="0"
                step="0.01"
                value={field.state.value ?? ''}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="75.00"
              />
            </FormField>
          )}
        </form.Field>

        {/* Stock quantity - Required */}
        <form.Field name="stock">
          {(field: any) => (
            <FormField
              label="Stock quantity"
              htmlFor={field.name}
              icon={<Warehouse size={16} />}
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                type="number"
                min="0"
                step="1"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="0"
              />
            </FormField>
          )}
        </form.Field>

        {/* Low stock threshold - Required */}
        <form.Field name="lowStockThreshold">
          {(field: any) => (
            <FormField
              label="Low stock threshold"
              htmlFor={field.name}
              icon={<Package size={16} />}
              description="Show a warning when stock reaches this quantity."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                type="number"
                min="0"
                step="1"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="5"
              />
            </FormField>
          )}
        </form.Field>

        {/* Barcode - Optional */}
        <form.Field name="barcode">
          {(field: any) => (
            <FormField
              label="Barcode"
              htmlFor={field.name}
              icon={<Barcode size={16} />}
              description="Optional product barcode."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="7312345678901"
              />
            </FormField>
          )}
        </form.Field>

        {/* Product weight - Optional */}
        <form.Field name="weightGrams">
          {(field: any) => (
            <FormField
              label="Weight (grams)"
              htmlFor={field.name}
              icon={<Scale size={16} />}
              description="Product weight in grams. Optional."
              error={field.state.meta.errors[0]?.message}
            >
              <Input
                id={field.name}
                type="number"
                min="1"
                step="1"
                value={field.state.value ?? ''}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder="250"
              />
            </FormField>
          )}
        </form.Field>
      </div>
    </section>
  );
}

export default ProductPricingInventory;
