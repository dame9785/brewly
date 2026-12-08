import { useState } from 'react';

import { Coffee, Globe, MapPin, Sparkles } from 'lucide-react';

// Components
import FormField from '@/components/ui/Form-Field';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';

// Zod validation schema
import { productSchema } from '@/validations/products/product-schema';

type Props = {
  form: any;
};

function ProductCoffeeDetails({ form }: Props) {
  // Local state for comma-separated input fields.
  const [tastingNotesInput, setTastingNotesInput] = useState('');
  const [recommendedMethodsInput, setRecommendedMethodsInput] = useState('');

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Coffee details</h2>
        <p className="text-muted-foreground mt-1 text-sm">Add origin, bean characteristics and flavor profile.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Origin country */}
        <form.Field
          name="originCountry"
          validators={{
            onBlur: productSchema.shape.originCountry,
          }}
        >
          {(field: any) => (
            <FormField
              label="Origin country"
              htmlFor={field.name}
              icon={<Globe size={16} />}
              error={field.state.meta.errors.join(', ')}
            >
              <Input
                id={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Ethiopia"
              />
            </FormField>
          )}
        </form.Field>

        {/* Origin region */}
        <form.Field
          name="originRegion"
          validators={{
            onBlur: productSchema.shape.originRegion,
          }}
        >
          {(field: any) => (
            <FormField
              label="Origin region"
              htmlFor={field.name}
              icon={<MapPin size={16} />}
              error={field.state.meta.errors.join(', ')}
            >
              <Input
                id={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Yirgacheffe"
              />
            </FormField>
          )}
        </form.Field>

        {/* Bean type */}
        <form.Field
          name="beanType"
          validators={{
            onBlur: productSchema.shape.beanType,
          }}
        >
          {(field: any) => (
            <FormField
              label="Bean type"
              htmlFor={field.name}
              icon={<Coffee size={16} />}
              error={field.state.meta.errors.join(', ')}
            >
              <Select
                id={field.name}
                name={field.name}
                value={field.state.value ?? ''}
                onValueChange={(value) => field.handleChange(value || null)}
                onBlur={field.handleBlur}
                placeholder="Select bean type"
                options={[
                  { value: 'ARABICA', label: 'Arabica' },
                  { value: 'ROBUSTA', label: 'Robusta' },
                  { value: 'BLEND', label: 'Blend' },
                  { value: 'OTHER', label: 'Other' },
                ]}
              />
            </FormField>
          )}
        </form.Field>

        {/* Roast level */}
        <form.Field
          name="roastLevel"
          validators={{
            onBlur: productSchema.shape.roastLevel,
          }}
        >
          {(field: any) => (
            <FormField
              label="Roast level"
              htmlFor={field.name}
              icon={<Coffee size={16} />}
              error={field.state.meta.errors.join(', ')}
            >
              <Select
                id={field.name}
                name={field.name}
                value={field.state.value ?? ''}
                onValueChange={(value) => field.handleChange(value || null)}
                onBlur={field.handleBlur}
                placeholder="Select roast level"
                options={[
                  { value: 'LIGHT', label: 'Light' },
                  { value: 'MEDIUM', label: 'Medium' },
                  { value: 'MEDIUM_DARK', label: 'Medium dark' },
                  { value: 'DARK', label: 'Dark' },
                ]}
              />
            </FormField>
          )}
        </form.Field>

        {/* Process method */}
        <form.Field
          name="processMethod"
          validators={{
            onBlur: productSchema.shape.processMethod,
          }}
        >
          {(field: any) => (
            <FormField
              label="Process method"
              htmlFor={field.name}
              icon={<Sparkles size={16} />}
              error={field.state.meta.errors.join(', ')}
            >
              <Select
                id={field.name}
                name={field.name}
                value={field.state.value ?? ''}
                onValueChange={(value) => field.handleChange(value || null)}
                onBlur={field.handleBlur}
                placeholder="Select process method"
                options={[
                  { value: 'WASHED', label: 'Washed' },
                  { value: 'NATURAL', label: 'Natural' },
                  { value: 'HONEY', label: 'Honey' },
                  { value: 'ANAEROBIC', label: 'Anaerobic' },
                  { value: 'OTHER', label: 'Other' },
                ]}
              />
            </FormField>
          )}
        </form.Field>

        {/* Acidity */}
        <form.Field
          name="acidity"
          validators={{
            onBlur: productSchema.shape.acidity,
          }}
        >
          {(field: any) => (
            <FormField
              label="Acidity"
              htmlFor={field.name}
              description="Rate from 1 (low) to 5 (high)."
              error={field.state.meta.errors.join(', ')}
            >
              <Input
                id={field.name}
                type="number"
                min="1"
                max="5"
                step="1"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="3"
              />
            </FormField>
          )}
        </form.Field>

        {/* Body */}
        <form.Field
          name="body"
          validators={{
            onBlur: productSchema.shape.body,
          }}
        >
          {(field: any) => (
            <FormField
              label="Body"
              htmlFor={field.name}
              description="Rate from 1 (light) to 5 (full)."
              error={field.state.meta.errors.join(', ')}
            >
              <Input
                id={field.name}
                type="number"
                min="1"
                max="5"
                step="1"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="3"
              />
            </FormField>
          )}
        </form.Field>
      </div>

      {/* Tasting notes */}
      <form.Field
        name="tastingNotes"
        validators={{
          onBlur: productSchema.shape.tastingNotes,
        }}
      >
        {(field: any) => (
          <FormField
            label="Tasting notes"
            htmlFor="tastingNotes"
            description="Enter flavor notes separated by commas."
            error={field.state.meta.errors.join(', ')}
          >
            <Input
              id="tastingNotes"
              value={tastingNotesInput}
              onChange={(e) => {
                const value = e.target.value;

                setTastingNotesInput(value);

                field.handleChange(
                  value
                    .split(',')
                    .map((note) => note.trim())
                    .filter(Boolean),
                );
              }}
              placeholder="Chocolate, Citrus, Floral"
            />
          </FormField>
        )}
      </form.Field>

      {/* Recommended brewing methods */}
      <form.Field
        name="recommendedMethods"
        validators={{
          onBlur: productSchema.shape.recommendedMethods,
        }}
      >
        {(field: any) => (
          <FormField
            label="Recommended brewing methods"
            htmlFor="recommendedMethods"
            description="Enter methods separated by commas."
            error={field.state.meta.errors.join(', ')}
          >
            <Input
              id="recommendedMethods"
              value={recommendedMethodsInput}
              onChange={(e) => {
                const value = e.target.value;

                setRecommendedMethodsInput(value);

                field.handleChange(
                  value
                    .split(',')
                    .map((method) => method.trim())
                    .filter(Boolean),
                );
              }}
              placeholder="V60, Espresso, French Press"
            />
          </FormField>
        )}
      </form.Field>
    </section>
  );
}

export default ProductCoffeeDetails;
