import { redirect, createFileRoute } from '@tanstack/react-router';
import { getSession } from '#/lib/auth/auth-server';

// Commponents
import Hero from '@/components/home/Hero';
import Categories from '@/components/categories/Categories';

// Hooks
import { useFeaturedCategories } from '@/hooks/categories/useFeaturedCategories';

export const Route = createFileRoute('/')({
  beforeLoad: async () => {
    const session = await getSession();

    if (!session) {
      throw redirect({
        to: '/login',
      });
    }
  },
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
    </div>
  );
}
