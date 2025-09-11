import DefaultLayout from "@/layouts/default";
import ProductGrid from "@/components/productGrid";
import { PRODUCTS } from "@/data";

export default function IndexPage() {
  return (
    <DefaultLayout>
      <ProductGrid products={PRODUCTS} />
    </DefaultLayout>
  );
}
