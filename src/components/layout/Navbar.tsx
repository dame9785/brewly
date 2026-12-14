import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { toast } from 'sonner';

import Container from '#/components/layout/Container';
import Button from '@/components/ui/Button';

import { authClient } from '#/lib/auth/auth-client';
import { signOut } from '#/lib/auth/auth-actions';

import { useCartTotalItems } from '@/stores/cart.store';

// ==========================================
// PUBLIC – NAVBAR
// ==========================================

function Navbar() {
  const navigate = useNavigate();
  const totalItems = useCartTotalItems();

  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  const handleLogout = async () => {
    const { error } = await signOut();

    if (error) {
      toast.error('Logout failed', {
        description: 'Something went wrong. Please try again.',
      });
      return;
    }

    setMenuOpen(false);

    toast.success('Successfully logged out', {
      description: 'See you again soon!',
    });

    await navigate({ to: '/login' });
  };

  const handleLogin = () => {
    setMenuOpen(false);
    navigate({ to: '/login' });
  };

  // ==========================================
  // PUBLIC – NAVIGATION
  // ==========================================

  return (
    <header className="text-background sticky top-0 z-50 border-b border-white/10 bg-[#211a16]/95 shadow-lg backdrop-blur-md">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-3 py-3">
          {/* BRAND */}
          <Link to="/" onClick={() => setMenuOpen(false)} className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5efe5] p-2 sm:size-11">
              <img src="/images/brewly-icon.png" alt="Brewly" className="h-full w-full object-contain" />
            </div>

            <span className="text-xl font-bold tracking-tight sm:text-2xl">
              Brewly<span className="text-[#b87545]">.</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-6 md:flex">
            {/* SHOPPING CART */}
            <Link
              to="/cart"
              className="relative flex items-center transition-colors hover:text-[#b87545]"
              aria-label={`Shopping cart, ${totalItems} items`}
            >
              <ShoppingCart size={22} />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-[#b87545] text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {!isPending && (
              <>
                {session ? (
                  <>
                    <span className="text-background/80 text-sm font-medium">Welcome, {session.user.name}</span>

                    {session.user.role === 'ADMIN' && (
                      <>
                        <Link
                          to="/admin/categories"
                          className="text-sm font-medium transition-colors hover:text-[#b87545]"
                        >
                          Categories
                        </Link>
                        <Link
                          to="/admin/products"
                          className="text-sm font-medium transition-colors hover:text-[#b87545]"
                        >
                          Products
                        </Link>
                      </>
                    )}

                    <Button text="Logout" type="button" variant="secondary" size="s" onClick={handleLogout} />
                  </>
                ) : (
                  <Button text="Login" type="button" variant="secondary" size="s" onClick={handleLogin} />
                )}
              </>
            )}
          </nav>

          {/* MOBILE ACTIONS */}
          <div className="flex shrink-0 items-center gap-4 md:hidden">
            {/* SHOPPING CART */}
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="relative flex items-center transition-colors hover:text-[#b87545]"
              aria-label={`Shopping cart, ${totalItems} items`}
            >
              <ShoppingCart size={22} />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-[#b87545] text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex size-10 items-center justify-center rounded-xl transition-colors hover:bg-white/10"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        {menuOpen && (
          <nav id="mobile-navigation" className="border-t border-white/10 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {!isPending && (
                <>
                  {session ? (
                    <>
                      <div className="border-b border-white/10 pb-4">
                        <p className="text-background/60 text-sm">Welcome back</p>

                        <p className="mt-1 font-semibold">{session.user.name}</p>
                      </div>

                      {session.user.role === 'ADMIN' && (
                        <>
                          <Link
                            to="/admin/categories"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10 hover:text-[#b87545]"
                          >
                            Categories
                          </Link>

                          <Link
                            to="/admin/products"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10 hover:text-[#b87545]"
                          >
                            Products
                          </Link>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-white/10 hover:text-[#b87545]"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={handleLogin}
                      className="rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-white/10 hover:text-[#b87545]"
                    >
                      Login
                    </button>
                  )}
                </>
              )}
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}

export default Navbar;
