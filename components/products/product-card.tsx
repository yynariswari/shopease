"use client";

import { X, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useState } from "react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format-price";
import { getIndonesianDescription } from "@/data/product-descriptions";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const [added, setAdded] = useState(false);

  const ratingStars = Math.round(product.rating);

  return (
    <>
      {/* Product Card */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="block w-full overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition hover:-translate-y-1 hover:shadow-lg"
      >
        <div className="flex h-56 items-center justify-center bg-gray-50 p-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="space-y-2 p-4">
          <p className="text-xs capitalize text-gray-500">{product.category}</p>

          <h2 className="line-clamp-2 min-h-12 font-semibold text-gray-900">
            {product.title}
          </h2>

          <p className="font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>

          <div className="flex items-center justify-between text-sm">
            <span className="tracking-wide text-amber-500">
              {"★".repeat(ratingStars)}
              <span className="text-gray-300">
                {"☆".repeat(5 - ratingStars)}
              </span>
            </span>

            <span className="text-gray-500">Stock: {product.stock}</span>
          </div>

          <p className="pt-2 text-sm font-medium text-gray-700">
            View Details →
          </p>
        </div>
      </button>

      {/* Product Detail Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Product details: ${product.title}`}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl md:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close product details"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            >
              <X size={22} />
            </button>

            <div className="grid gap-8 pt-6 md:grid-cols-2">
              {/* Product Image */}
              <div className="flex min-h-64 items-center justify-center rounded-xl bg-gray-50 p-6">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="max-h-80 w-full object-contain"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-col">
                <p className="text-sm capitalize text-gray-500">
                  {product.category}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {product.title}
                </h2>

                <p className="mt-4 text-2xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <span className="tracking-wide text-amber-500">
                    {"★".repeat(ratingStars)}
                    <span className="text-gray-300">
                      {"☆".repeat(5 - ratingStars)}
                    </span>
                  </span>

                  <span className="text-sm text-gray-500">
                    {product.stock} in stock
                  </span>
                </div>

                <div className="mt-6 border-t pt-5">
                  <h3 className="font-semibold text-gray-900">
                    Product Description
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {getIndonesianDescription(product.id)}
                  </p>
                </div>

                <p className="mt-5 text-sm text-gray-500">
                  Brand: {product.brand || "Generic"}
                </p>

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
