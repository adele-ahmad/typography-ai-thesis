export type Product = {
  id: number;
  name: string;
  price: number;
  tag: string;
  image: string; // path under /public
  isNew?: boolean;
  isDeal?: boolean;
  rating: number;
};

export const PRODUCTS: Product[] = [
  { id: 1, name: "Everyday Backpack", price: 39, tag: "Best seller", image: "/images/backpack.jpg", rating: 4.5, isDeal: true },
  { id: 2, name: "Minimal Watch", price: 79, tag: "New", image: "/images/watch-1.jpg", rating: 4.6, isNew: true },
  { id: 3, name: "Wireless Earbuds", price: 49, tag: "Top rated", image: "/images/earbuds.jpg", rating: 4.7, isDeal: true },
  { id: 4, name: "Desk Lamp", price: 29, tag: "Editor’s pick", image: "/images/lamp.jpg", rating: 4.4 },
  { id: 5, name: "Water Bottle", price: 14, tag: "Eco", image: "/images/bottle.jpg", rating: 4.5, isDeal: true },
  { id: 6, name: "Gym Gloves", price: 12, tag: "Value", image: "/images/watch-2.jpg", rating: 4.6 },
  { id: 7, name: "Laptop Stand", price: 24, tag: "Work setup", image: "/images/watch-3.jpg", rating: 4.7, isNew: true },
  { id: 8, name: "Running Cap", price: 9, tag: "Lightweight", image: "/images/watch-4.jpg", rating: 4.4, isDeal: true },
];
