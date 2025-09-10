import { Product, Shop } from "./types";

export const SHOPS: Shop[] = [
  { id: "flowery-fragrant", name: "Flowery Fragrant" },
  { id: "bloomwell", name: "Bloomwell" },
  { id: "petal-point", name: "Petal Point" },
  { id: "rose-room", name: "Rose Room" },
  { id: "tulip-town", name: "Tulip Town" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    shopId: "flowery-fragrant",
    name: "Rose",
    price: 18,
    createdAt: "2025-06-22",
    imageUrl:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Feskipaper.com%2Fimages%2Fflower-pictures-2.jpg&f=1&nofb=1&ipt=6aff15d2e825a2cc610d61ade33a24e7560f04a3c3a532a7536ba796c444a6bc",
  },
  {
    id: "p2",
    shopId: "flowery-fragrant",
    name: "Lily",
    price: 22,
    createdAt: "2025-05-12",
    imageUrl:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fget.pxhere.com%2Fphoto%2Fblossom-plant-photography-flower-petal-bloom-red-botany-flora-close-up-dahlia-late-summer-dahlia-garden-fiery-autumn-flower-macro-photography-flowering-plant-daisy-family-plant-stem-land-plant-garden-cosmos-206439.jpg&f=1&nofb=1&ipt=5722f97294212f08f62f265cf8202c1fa78e95459a1660a54eab532f992db3c7",
  },
  {
    id: "p3",
    shopId: "flowery-fragrant",
    name: "Tulip",
    price: 12,
    createdAt: "2025-07-03",
    imageUrl:
      "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.forestwander.com%2Fwp-content%2Foriginal%2F2011_02%2Fbeautiful-pink-flower.jpg&f=1&nofb=1&ipt=97afbfed2decfd728b1b78711a66f8c5656cde1e38b5b60df07303b86300726e",
  },
  {
    id: "p4",
    shopId: "bloomwell",
    name: "Rose",
    price: 16,
    createdAt: "2025-06-10",
    imageUrl:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.pexels.com%2Fphotos%2F35646%2Fpexels-photo.jpg%3Fcs%3Dsrgb%26dl%3Dgarden-flower-close-up-35646.jpg%26fm%3Djpg&f=1&nofb=1&ipt=5b834ea38ffd9aa1f72a23804284c908248f6ddda0f4d373a285d7aa6eacb0ad",
  },
  {
    id: "p5",
    shopId: "bloomwell",
    name: "Orchid",
    price: 28,
    createdAt: "2025-05-28",
  },
  {
    id: "p6",
    shopId: "petal-point",
    name: "Daisy",
    price: 10,
    createdAt: "2025-07-01",
  },
  {
    id: "p7",
    shopId: "rose-room",
    name: "Rose",
    price: 20,
    createdAt: "2025-05-02",
  },
  {
    id: "p8",
    shopId: "tulip-town",
    name: "Tulip",
    price: 11,
    createdAt: "2025-06-29",
  },
];
