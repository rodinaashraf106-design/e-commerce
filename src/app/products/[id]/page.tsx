import Link from "next/link";
import { ChevronRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import type { Product } from "@/types/product";
import ProductImages from "@/app/_components/Product/ProductImages";
import ProductActions from "@/app/_components/Product/ProductActions";
import ProductTabs from "@/app/_components/Product/ProductTabs";
import RelatedProducts from "@/app/_components/Product/RelatedProducts";
import Stars from "@/app/_components/Product/Stars";

const API = "https://ecommerce.routemisr.com/api/v1";

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API}/products/${id}`);
    const data = await res.json();
    return data.data;
  } catch {
    return null;
  }
}

async function getRelated(categoryId: string): Promise<Product[]> {
  try {
    const res = await fetch(`${API}/products?category[in]=${categoryId}`);
    const data = await res.json();
    return data.data;
  } catch {
    return [];
  }
}

export default async function ProductPage(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const product = await getProduct(id);

  if (!product) {
    return <p className="py-20 text-center text-[#6A7282]">Product not found</p>;
  }

  const allRelated = await getRelated(product.category._id);
  const related = allRelated.filter((p) => p._id !== product._id);

  const images = [product.imageCover, ...product.images];

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 text-[#364153]">
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#6A7282]">
        <Link href="/" className="hover:text-[#16A34A]">Home</Link>
        <ChevronRight size={12} />
        <span>{product.category.name}</span>
        <ChevronRight size={12} />
        <span>{product.subcategory[0]?.name}</span>
        <ChevronRight size={12} />
        <span className="text-[#101828]">{product.title}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <ProductImages images={images} title={product.title} />

        <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
          <div className="flex gap-2 text-xs">
            <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-[#16A34A]">{product.category.name}</span>
            <span className="rounded-full bg-[#F3F4F6] px-3 py-1">{product.brand?.name}</span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-[#101828]">{product.title}</h1>

          <div className="mt-2 flex items-center gap-2">
            <Stars rating={product.ratingsAverage} />
            <span className="text-xs text-[#6A7282]">{product.ratingsAverage} ({product.ratingsQuantity} review)</span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold text-[#101828]">{product.priceAfterDiscount ?? product.price} EGP</span>
            {product.priceAfterDiscount && (
              <span className="text-[#6A7282] line-through">{product.price} EGP</span>
            )}
          </div>

          <span className="mt-3 inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-xs text-[#16A34A]">
            {product.quantity > 0 ? "In Stock" : "Out of Stock"}
          </span>

          <p className="mt-4 whitespace-pre-line border-t border-[#E5E7EB] pt-4 text-sm text-[#4A5565]">{product.description}</p>

          <ProductActions
            productId={product._id}
            price={product.priceAfterDiscount ?? product.price}
            stock={product.quantity}
          />

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-[#E5E7EB] pt-4 text-xs">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-[#16A34A]" />
              <div><p className="font-semibold">Free Delivery</p><p className="text-[#6A7282]">Orders over 500 EGP</p></div>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={18} className="text-[#16A34A]" />
              <div><p className="font-semibold">30 Days Return</p><p className="text-[#6A7282]">Money back</p></div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#16A34A]" />
              <div><p className="font-semibold">Secure Payment</p><p className="text-[#6A7282]">100% Protected</p></div>
            </div>
          </div>
        </div>
      </div>

      <ProductTabs product={product} />
      <RelatedProducts products={related} />
    </main>
  );
}
