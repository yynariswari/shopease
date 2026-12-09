import type { Product, ProductResponse } from "@/types/product";

const API_URL = "https://dummyjson.com";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products?limit=12`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductResponse = await response.json();

  return data.products;
}

export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}
