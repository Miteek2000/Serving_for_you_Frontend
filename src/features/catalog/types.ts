import type { ProductCategoryOption } from "./data/product-options";

export type ProductUnit = "u" | "L" | "kg";

export type CategoryId = "piezas" | "kilo" | "litro";
export type CategoryFilter = "todos" | CategoryId;

export type Product = {
  id: string;
  category: CategoryId;
  categoria?: ProductCategoryOption;
  name: string;
  description: string;
  sizeLabel: string;
  sizeDotColor: string;
  unitLabel: string;
  price: string;
  priceUnit: string;
  image: string;
};

export type CatalogCategory = {
  id: CategoryFilter;
  label: string;
};