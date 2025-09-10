import DefaultLayout from "@/layouts/default";
import ProductCard from "@/components/productCard";
import { PRODUCTS } from "@/data";

function ProductList() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {PRODUCTS.map((product) => (
        <ProductCard
          key={product.id ?? product.shopId ?? product.name}
          product={product}
        />
      ))}
    </div>
  );
}

export default function IndexPage() {
  return (
    <DefaultLayout>
      <ProductList />
    </DefaultLayout>
  );
}
