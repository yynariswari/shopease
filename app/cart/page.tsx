"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/format-price";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  const totalPrice = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-10 text-center shadow-sm">
          <ShoppingBag size={56} className="mx-auto text-gray-400" />

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h1>

          <p className="mt-2 text-gray-500">
            Belum ada produk di keranjang belanja kamu.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-medium text-white hover:bg-gray-700"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>

            <p className="mt-2 text-gray-500">
              {items.length} product(s) in your cart
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-sm font-medium text-red-500 hover:text-red-700"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-lg bg-gray-50 p-3 sm:w-28">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold text-gray-900">
                    {item.product.title}
                  </h2>

                  <p className="mt-2 font-bold text-gray-900">
                    {formatPrice(item.product.price)}
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="rounded-md border p-1.5 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="min-w-6 text-center font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="rounded-md border p-1.5 text-gray-600 hover:bg-gray-100"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="font-bold text-gray-900">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

            <div className="mt-6 flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <div className="mt-4 flex justify-between border-t pt-4">
              <span className="font-semibold text-gray-900">Total</span>

              <span className="text-xl font-bold text-gray-900">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <button
              disabled
              className="mt-6 w-full cursor-not-allowed rounded-lg bg-gray-300 px-5 py-3 font-medium text-gray-600"
            >
              Checkout
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Checkout feature coming soon
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
