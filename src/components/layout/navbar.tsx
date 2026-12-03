import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { authClient } from '#/lib/auth/auth-client';
import { Link, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { ShoppingCart } from 'lucide-react';

import { signOut } from '#/lib/auth/auth-actions';
import { useCartTotalItems } from '@/stores/cart.store';

// ==========================================
// PUBLIC – NAVBAR
// ==========================================

function Navbar() {
  const navigate = useNavigate();
  const totalItems = useCartTotalItems();

  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    const { error } = await signOut();

    if (error) {
      toast.error('Logout failed', {
        description: 'Something went wrong. Please try again.',
      });
      return;
    }

    toast.success('Successfully logged out', {
      description: 'See you again soon!',
    });

    await navigate({ to: '/login' });
  };

  return (
    <header className="text-background sticky top-0 z-50 border-b border-white/10 bg-[#211a16]/95 shadow-lg backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between py-3">
          {/* BRAND */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f5efe5] p-2">
              <img src="/images/brewly-icon.png" alt="Brewly" className="h-full w-full object-contain" />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              Brewly<span className="text-[#b87545]">.</span>
            </span>
          </Link>

          {/* NAVIGATION */}
          <div className="flex items-center gap-4">
            {/* SHOPPING CART */}
            <Link
              to="/cart"
              className="text-background relative flex items-center transition-colors hover:text-[#b87545]"
              aria-label={`Shopping cart, ${totalItems} items`}
            >
              <ShoppingCart size={22} />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-[#b87545] text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* AUTHENTICATION */}
            {!isPending && (
              <div className="flex items-center gap-4">
                {session ? (
                  <>
                    <span className="text-background/80 hidden text-sm font-medium sm:block">
                      Welcome, {session.user.name}
                    </span>

                    {/* ADMIN NAVIGATION */}
                    {session.user.role === 'ADMIN' && (
                      <Link
                        to="/admin/categories"
                        className="text-background text-sm font-medium transition-colors hover:text-[#b87545]"
                      >
                        Categories
                      </Link>
                    )}

                    <Button text="Logout" type="button" variant="secondary" size="s" onClick={handleLogout} />
                  </>
                ) : (
                  <Button
                    text="Login"
                    type="button"
                    variant="secondary"
                    size="s"
                    onClick={() => navigate({ to: '/login' })}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
