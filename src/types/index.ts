import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};
export type Shop = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  shopId: string;
  name: string;
  price: number;
  createdAt: string;
  imageUrl?: string;
};
