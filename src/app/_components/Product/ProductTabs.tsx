"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/types/product";

const features = ["Premium Quality Product", "100% Authentic Guarantee", "Fast & Secure Packaging", "Quality Tested"];

export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState("details");

  const tabs = [
    { id: "details", name: "Product Details" },
    { id: "reviews", name: `Reviews (${product.ratingsQuantity})` },
    { id: "shipping", name: "Shipping & Returns" },
  ];

  return (
    <div className="mt-10 rounded-lg border border-[#E5E7EB] bg-white">
      <div className="flex overflow-x-auto border-b border-[#E5E7EB]">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 whitespace-nowrap px-4 py-4 text-sm font-medium sm:px-6 ${
              tab === t.id ? "border-b-2 border-[#16A34A] text-[#16A34A]" : "text-[#6A7282]"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === "details" && (
          <div>
            <h3 className="font-bold text-[#101828]">About this Product</h3>
            <p className="mt-2 whitespace-pre-line text-sm text-[#4A5565]">{product.description}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-[#F9FAFB] p-4 text-sm">
                <h4 className="mb-3 font-bold text-[#101828]">Product Information</h4>
                <div className="flex justify-between py-1"><span className="text-[#6A7282]">Category</span><span className="font-medium">{product.category.name}</span></div>
                <div className="flex justify-between py-1"><span className="text-[#6A7282]">Subcategory</span><span className="font-medium">{product.subcategory[0]?.name}</span></div>
                <div className="flex justify-between py-1"><span className="text-[#6A7282]">Brand</span><span className="font-medium">{product.brand?.name}</span></div>
                <div className="flex justify-between py-1"><span className="text-[#6A7282]">Items Sold</span><span className="font-medium">{product.sold} sold</span></div>
              </div>

              <div className="rounded-lg bg-[#F9FAFB] p-4 text-sm">
                <h4 className="mb-3 font-bold text-[#101828]">Key Features</h4>
                {features.map((f) => (
                  <p key={f} className="flex items-center gap-2 py-1 text-[#4A5565]">
                    <Check size={14} className="text-[#16A34A]" /> {f}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <p className="text-sm text-[#4A5565]">
            Rating: {product.ratingsAverage} / 5 from {product.ratingsQuantity} reviews.
          </p>
        )}

        {tab === "shipping" && (
          <p className="text-sm text-[#4A5565]">
            Free shipping on orders over 500 EGP. You can return this product within 30 days of delivery.
          </p>
        )}
      </div>
    </div>
  );
}
