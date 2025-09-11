export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "FlowerD",
  description: "Beautiful flowers for any occassion!",
  navItems: [
    {
      label: "Shop",
      href: "/",
    },
    {
      label: "Shopping Cart",
      href: "/shopping-cart",
    },
  ],
};

export const items: { key: string; label: string }[] = [
  { key: "flowery-fragrant", label: "Flowery Fragrant" },
  { key: "bloomwell", label: "Bloomwell" },
  { key: "petal-point", label: "Petal Point" },
  { key: "rose-room", label: "Rose Room" },
  { key: "tulip-town", label: "Tulip Town" },
  { key: "orchid-oasis", label: "Orchid Oasis" },
  { key: "daisy-den", label: "Daisy Den" },
  { key: "lily-lane", label: "Lily Lane" },
  { key: "peony-place", label: "Peony Place" },
  { key: "sunflower-station", label: "Sunflower Station" },
];
