import DefaultLayout from "@/layouts/default";
import ProductGrid from "@/components/productGrid";
import { PRODUCTS } from "@/data";
import { Sort } from "@/components/sort";

export default function IndexPage() {
  return (
    <DefaultLayout>
      <Sort />
      <ProductGrid products={PRODUCTS} />
    </DefaultLayout>
  );
}
