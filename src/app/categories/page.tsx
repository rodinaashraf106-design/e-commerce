import Image from "next/image";
import { Layers } from "lucide-react";
import PageHeader from "@/app/_components/PageHeader/PageHeader";
import type { Category } from "@/types/product";

async function getCategories() {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
    const data = await res.json();
    return data.data as Category[];
  } catch {
    return [];
  }
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <main>
      <PageHeader
        title="All Categories"
        subtitle="Browse our wide range of product categories"
        icon={<Layers size={24} />}
      />

      <section className="mx-auto max-w-[1000px] px-4 py-8">
        {categories.length === 0 && <p className="py-10 text-center text-gray-500">No categories found</p>}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <div
              key={category._id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={category.image}
                alt={category.name}
                width={200}
                height={200}
                className="h-36 w-full rounded-lg object-cover"
              />
              <p className="mt-3 text-sm font-semibold text-gray-900">{category.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
