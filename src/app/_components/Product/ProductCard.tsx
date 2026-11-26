import Link from "next/link";
import Image from "next/image";
import { FaEye } from "react-icons/fa";
import { TfiReload } from "react-icons/tfi";
import Stars from "./Stars";
import { AddToCartButton, WishlistButton } from "./CardButtons";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - (product.priceAfterDiscount as number)) / product.price) * 100)
    : 0;

  const iconBox =
    "absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A]";

  return (
    <div className="relative rounded-lg border border-[#E5E7EB] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {hasDiscount && (
        <span className="absolute left-2 top-2 z-10 rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
          -{discountPercent}%
        </span>
      )}

      <Link href={`/products/${product._id}`}>
        <Image
          src={product.imageCover}
          alt={product.title}
          width={300}
          height={300}
          className="h-[200px] w-full object-contain"
        />
      </Link>

      <div className={`${iconBox} top-3`}>
        <WishlistButton productId={product._id} />
      </div>
      <div className={`${iconBox} top-14`}>
        <TfiReload className="h-[14px] w-[14px] text-[#4A5565]" />
      </div>
      <div className={`${iconBox} top-[100px]`}>
        <Link href={`/products/${product._id}`}>
          <FaEye className="h-[14px] w-[14px] text-[#4A5565] hover:text-[#16A34A]" />
        </Link>
      </div>

      <p className="mt-2 text-xs text-[#6A7282]">{product.category.name}</p>
      <Link href={`/products/${product._id}`} className="line-clamp-2 text-sm text-[#364153]">
        {product.title}
      </Link>

      <div className="mt-1 flex items-center gap-1">
        <Stars rating={product.ratingsAverage} />
        <span className="text-xs text-[#6A7282]">
          {product.ratingsAverage} ({product.ratingsQuantity})
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between">
        {hasDiscount ? (
          <div>
            <p className="font-bold text-[#16A34A]">{product.priceAfterDiscount} EGP</p>
            <p className="text-xs text-[#6A7282] line-through">{product.price} EGP</p>
          </div>
        ) : (
          <p className="font-bold text-[#1E2939]">{product.price} EGP</p>
        )}
        <AddToCartButton productId={product._id} />
      </div>
    </div>
  );
}
