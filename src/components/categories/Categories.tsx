// //Components
import CategoryHeading from '@/components/categories/CategoryHeading';
import CategoryCard from '@/components/categories/CategoryCard';
import type { FeaturedCategory } from '@/types/categories';

type Props = {
  categories: FeaturedCategory[];
  isPending: boolean;
  isError: boolean;
};

function Categories({ categories, isPending, isError }: Props) {
  return (
    <section className="bg-background w-full py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CategoryHeading />

        {isPending && <p>Loading categories...</p>}

        {isError && <p>Could not load categories.</p>}

        {!isPending && !isError && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                title={category.name}
                description={category.description ?? ''}
                imageUrl={category.imageUrl ?? ''}
                alt={category.name}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Categories;
