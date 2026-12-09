import CartButton from "@/components/cart/cart-button";
import { getProducts } from "@/services/product-service";
import ProductList from "@/components/products/product-list";

export const instant = false;

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/handbags.png"
              alt="ShopEase Logo"
              className="h-10 w-10 object-contain"
            />

            <h1 className="text-2xl font-bold text-gray-900">ShopEase</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm text-gray-600">
            <span>Home</span>
            <span>Products</span>
            <CartButton />
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Discover Products
          </h2>

          <p className="mt-2 text-gray-500">
            Temukan berbagai pilihan produk untuk kebutuhan sehari-hari.
          </p>
        </div>

        <ProductList products={products} />
      </section>
    </main>
  );
}
