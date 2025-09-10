import ProductCard from "@/components/productCard";
import { Product } from "@/types";

type Props = {
  products: Product[];
};

function ProductGrid({ products }: Props) {
  if (!products.length) {
    return (
      <div className="text-center text-default-500 py-10">
        No products in this shop.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

export default ProductGrid;
