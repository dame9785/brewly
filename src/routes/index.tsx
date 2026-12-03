// TanStack Router
import { createFileRoute } from '@tanstack/react-router';

// Components
import Hero from '@/components/home/Hero';
import Categories from '@/components/categories/Categories';
import Products from '@/components/products/Products';

// Hooks
import { useFeaturedCategories } from '@/hooks/categories/useFeaturedCategories';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  const { data: categories, isPending, isError } = useFeaturedCategories();

  return (
    <div>
      {/* Hero */}
      <Hero />

      {/* Categories Section */}
      <Categories categories={categories ?? []} isPending={isPending} isError={isError} />

      {/* Products */}
      <Products />
    </div>
  );
}

export default Home;
