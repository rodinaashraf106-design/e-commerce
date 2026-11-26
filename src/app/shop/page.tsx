import { Package } from "lucide-react";
import PageHeader from "@/app/_components/PageHeader/PageHeader";
import ShopContent from "@/app/_components/Shop/ShopContent";

export default async function ShopPage(props: PageProps<"/shop">) {
  const searchParams = await props.searchParams;
  const search = typeof searchParams.search === "string" ? searchParams.search : "";

  return (
    <main>
      <PageHeader
        title={search ? "Search Results" : "All Products"}
        subtitle="Explore our complete product collection"
        icon={<Package size={24} />}
      />
      <div className="mx-auto w-full max-w-[1200px] px-4 py-6 text-[#364153]">
        <ShopContent initialSearch={search} />
      </div>
    </main>
  );
}
