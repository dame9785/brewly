// ==========================================
// PUBLIC – CART TYPES
// ==========================================

// Product information stored in the cart.
export type CartItem = {
  productId: number;
  name: string;
  slug: string;
  price: string;
  imageUrl: string | null;
  quantity: number;
  stock: number;
};

// Cart state.
export type CartState = {
  items: CartItem[];
};

// Cart actions.
export type CartActions = {
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
};

// Complete cart store.
export type CartStore = CartState & CartActions;
