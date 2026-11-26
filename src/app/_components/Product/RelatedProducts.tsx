"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Stars from "./Stars";
import type { Product } from "@/types/product";

export default function RelatedProducts({ products }: { products: Product[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  function scroll(amount: number) {
    listRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="mt-12">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="border-l-4 border-[#16A34A] pl-3 text-xl font-bold text-[#101828]">
          You May Also <span className="text-[#16A34A]">Like</span>
        </h2>
        <div className="flex gap-2">
          <button onClick={() => scroll(-300)} className="rounded-full border border-[#E5E7EB] p-2 hover:text-[#16A34A]">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => scroll(300)} className="rounded-full border border-[#E5E7EB] p-2 hover:text-[#16A34A]">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div ref={listRef} className="flex gap-4 overflow-x-auto pb-2">
        {products.map((p) => (
          <Link
            key={p._id}
            href={`/products/${p._id}`}
            className="w-[220px] shrink-0 rounded-lg border border-[#E5E7EB] bg-white p-3 hover:shadow-lg"
          >
            <Image src={p.imageCover} alt={p.title} width={200} height={200} className="h-[160px] w-full object-contain" />
            <p className="mt-3 text-xs text-[#6A7282]">{p.category.name}</p>
            <p className="line-clamp-2 text-sm text-[#364153]">{p.title}</p>
            <div className="mt-1 flex items-center gap-1">
              <Stars rating={p.ratingsAverage} />
              <span className="text-xs text-[#6A7282]">{p.ratingsAverage} ({p.ratingsQuantity})</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-bold text-[#1E2939]">{p.priceAfterDiscount ?? p.price} EGP</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16A34A] text-white">
                <Plus size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
