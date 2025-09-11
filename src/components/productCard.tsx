import { Product } from "@/types";
import { Card, CardFooter, Image, Button } from "@heroui/react";

type Props = {
  product: Product;
};

function ProductCard({ product }: Props) {
  return (
    <Card
      isFooterBlurred
      radius="lg"
      className="relative h-56 w-full overflow-hidden border-none"
    >
      <Image
        alt="Flower Image"
        removeWrapper
        className="absolute inset-0 h-full w-full object-cover"
        src={product.imageUrl}
      />
      <CardFooter className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
        <p className="text-tiny text-white/80">{product.name}</p>
        <p className="text-tiny text-white/80">{product.price}$</p>

        <Button
          className="text-tiny text-white bg-black/20"
          color="default"
          radius="lg"
          size="sm"
          variant="flat"
        >
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ProductCard;
