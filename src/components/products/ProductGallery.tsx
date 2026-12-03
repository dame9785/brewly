type ProductGalleryProps = {
  imageUrl: string | null;
  productName: string;
};

// ==========================================
// PUBLIC – PRODUCT GALLERY
// ==========================================

export default function ProductGallery({ imageUrl, productName }: ProductGalleryProps) {
  return (
    <div className="border-border bg-surface-muted relative overflow-hidden rounded-3xl border p-3 shadow-sm sm:p-5">
      <div className="bg-surface overflow-hidden rounded-2xl">
        <img
          src={imageUrl || '/images/product-placeholder.png'}
          alt={productName}
          className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>

      <div className="bg-background/90 absolute top-7 left-7 rounded-full border border-white/60 px-4 py-2 shadow-sm backdrop-blur-sm">
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">Brewly Selection</span>
      </div>
    </div>
  );
}
