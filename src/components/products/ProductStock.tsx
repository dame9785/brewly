type ProductStockProps = {
  stock: number;
};

// ==========================================
// PUBLIC – PRODUCT STOCK
// ==========================================

export default function ProductStock({ stock }: ProductStockProps) {
  const isInStock = stock > 0;

  return (
    <div className="mt-6">
      {isInStock ? (
        <p className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm font-medium text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          In stock ({stock} available)
        </p>
      ) : (
        <p className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-4 py-2 text-sm font-medium text-red-600">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          Out of stock
        </p>
      )}
    </div>
  );
}
