import ProductSkeleton from '#/components/products/ProductSkeleton';
import { useAdminProducts } from '#/hooks/products/useAdminProducts';

function ProductTable() {
  const { data: products, isPending, isError, error } = useAdminProducts();

  if (isPending) {
    return <ProductSkeleton />;
  }

  return (
    <div className="mt-8 space-y-3">
      {products?.map((product) => (
        <div key={product.id} className="rounded-lg border p-4">
          <h3 className="font-semibold">{product.name}</h3>
          <p>{product.price} kr</p>
          <p className="text-sm text-gray-500">{product.category.name}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductTable;
