type Props = {
  quantity: number;
  stock: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

// ==========================================
// PUBLIC – CART QUANTITY SELECTOR
// ==========================================

export default function CartQuantitySelector({ quantity, stock, onIncrease, onDecrease }: Props) {
  return (
    <div className="border-border flex items-center gap-3 rounded-lg border p-1">
      <button
        type="button"
        onClick={onDecrease}

        aria-label="Decrease quantity"
        className="text-foreground hover:text-primary cursor-pointer rounded-md p-1 transition-colors disabled:cursor-not-allowed disabled:opacity-30"
      >
        <span aria-hidden="true">−</span>
      </button>

      <span className="text-foreground min-w-5 text-center text-sm font-semibold">{quantity}</span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={quantity >= stock}
        aria-label="Increase quantity"
        className="text-foreground hover:text-primary cursor-pointer rounded-md p-1 transition-colors disabled:cursor-not-allowed disabled:opacity-30"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
