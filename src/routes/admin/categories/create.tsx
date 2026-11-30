import { createFileRoute, redirect } from '@tanstack/react-router';

import { getSession } from '@/lib/auth/auth-server';

import RegisterCategoryForm from '#/components/admin/categories/RegisterCategoryForm';

export const Route = createFileRoute('/admin/categories/create')({
  beforeLoad: async () => {
    const session = await getSession();

    if (!session) {
      throw redirect({ to: '/login' });
    }

    if (session.user.role !== 'ADMIN') {
      throw redirect({ to: '/' });
    }
  },

  component: CreateCategoryPage,
});

function CreateCategoryPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <RegisterCategoryForm />
    </main>
  );
}
