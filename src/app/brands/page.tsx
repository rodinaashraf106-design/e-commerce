import Link from "next/link";
import Image from "next/image";
import { Tag } from "lucide-react";

type Brand = {
  _id: string;
  name: string;
  image: string;
};

async function getBrands() {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=100");
    const data = await res.json();
    return data.data as Brand[];
  } catch {
    return [];
  }
}

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <main>
      <section className="bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-8 text-white">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-3 text-xs">
            <Link href="/">Home</Link> / Brands
          </p>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Tag size={24} />
            </span>
            <div>
              <h1 className="text-2xl font-bold">Top Brands</h1>
              <p className="text-sm text-purple-100">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-4 py-8">
        {brands.length === 0 && <p className="py-10 text-center text-gray-500">No brands found</p>}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {brands.map((brand) => (
            <div
              key={brand._id}
              className="rounded-xl border border-gray-200 bg-white p-3 text-center shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-24 items-center justify-center rounded-lg bg-gray-50 p-2">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={100}
                  height={80}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <p className="mt-2 truncate text-xs text-gray-600">{brand.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
