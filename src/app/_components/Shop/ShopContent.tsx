"use client";
import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/app/_components/Product/ProductCard";
import type { Product, Category, Brand } from "@/types/product";

const API = "https://ecommerce.routemisr.com/api/v1";
const PER_PAGE = 12;

export default function ShopContent({
  initialSearch,
  initialCategory = "",
}: {
  initialSearch: string;
  initialCategory?: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(initialSearch);
  const [selectedCats, setSelectedCats] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const quickPrices = [
    { label: "Under 500", value: "500" },
    { label: "Under 1K", value: "1000" },
    { label: "Under 5K", value: "5000" },
    { label: "Under 10K", value: "10000" },
  ];

  useEffect(() => {
    async function loadData() {
      try {
        const productsRes = await fetch(`${API}/products?limit=100`);
        const productsData = await productsRes.json();
        setProducts(productsData.data || []);

        const catRes = await fetch(`${API}/categories`);
        const catData = await catRes.json();
        setCategories(catData.data || []);

        const brandRes = await fetch(`${API}/brands`);
        const brandData = await brandRes.json();
        setBrands(brandData.data || []);
      } catch {
        setError("Could not load products");
      }
      setLoading(false);
    }
    loadData();
  }, []);

  function toggleItem(list: string[], setList: (value: string[]) => void, id: string) {
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
    setPage(1);
  }

  function clearFilters() {
    setSelectedCats([]);
    setSelectedBrands([]);
    setMinPrice("");
    setMaxPrice("");
    setSearch("");
    setPage(1);
  }

  let filtered = products.filter((product) => {
    const price = product.priceAfterDiscount ?? product.price;
    if (search && !product.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedCats.length > 0 && !selectedCats.includes(product.category._id)) return false;
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand?._id)) return false;
    if (minPrice && price < Number(minPrice)) return false;
    if (maxPrice && price > Number(maxPrice)) return false;
    return true;
  });

  if (sort === "low") {
    filtered = [...filtered].sort((a, b) => (a.priceAfterDiscount ?? a.price) - (b.priceAfterDiscount ?? b.price));
  } else if (sort === "high") {
    filtered = [...filtered].sort((a, b) => (b.priceAfterDiscount ?? b.price) - (a.priceAfterDiscount ?? a.price));
  } else if (sort === "rating") {
    filtered = [...filtered].sort((a, b) => b.ratingsAverage - a.ratingsAverage);
  }

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visibleProducts = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const checkboxRow = "flex cursor-pointer items-center gap-2 py-1 text-sm text-[#4A5565]";
  const priceInput = "w-full min-w-0 rounded border border-[#E5E7EB] px-2 py-1.5 text-sm outline-none focus:border-[#16A34A]";

  return (
    <div>
      <div className="flex max-w-[500px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 focus-within:border-[#16A34A]">
        <Search size={16} className="text-gray-400" />
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search for products..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="mb-3 flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-2 text-sm lg:hidden"
          >
            <SlidersHorizontal size={14} /> Filters
          </button>

          <div className={`${showFilters ? "block" : "hidden"} space-y-5 rounded-xl border border-[#E5E7EB] bg-white p-4 lg:block`}>
            <div className="border-b border-[#E5E7EB] pb-5">
              <h3 className="mb-2 text-sm font-bold text-[#101828]">Categories</h3>
              <div className="max-h-[220px] overflow-y-auto p-1">
                {categories.map((cat) => (
                  <label key={cat._id} className={checkboxRow}>
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(cat._id)}
                      onChange={() => toggleItem(selectedCats, setSelectedCats, cat._id)}
                      className="h-4 w-4 shrink-0 accent-[#16A34A]"
                    />
                    {cat.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="border-b border-[#E5E7EB] pb-5">
              <h3 className="mb-2 text-sm font-bold text-[#101828]">Price Range</h3>
              <div className="flex gap-2">
                <div>
                  <p className="mb-1 text-xs text-[#6A7282]">Min (EGP)</p>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value);
                      setPage(1);
                    }}
                    className={priceInput}
                  />
                </div>
                <div>
                  <p className="mb-1 text-xs text-[#6A7282]">Max (EGP)</p>
                  <input
                    type="number"
                    min="0"
                    placeholder="No limit"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value);
                      setPage(1);
                    }}
                    className={priceInput}
                  />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {quickPrices.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => {
                      setMinPrice("");
                      setMaxPrice(item.value);
                      setPage(1);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs ${
                      maxPrice === item.value ? "bg-[#16A34A] text-white" : "bg-gray-100 text-[#4A5565]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-[#101828]">Brands</h3>
              <div className="max-h-[220px] overflow-y-auto p-1">
                {brands.map((brand) => (
                  <label key={brand._id} className={checkboxRow}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand._id)}
                      onChange={() => toggleItem(selectedBrands, setSelectedBrands, brand._id)}
                      className="h-4 w-4 shrink-0 accent-[#16A34A]"
                    />
                    {brand.name}
                  </label>
                ))}
              </div>
            </div>

            <button onClick={clearFilters} className="text-sm text-[#16A34A]">
              Clear all filters
            </button>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#6A7282]">{filtered.length} products</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#6A7282]">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded border border-[#E5E7EB] bg-white px-2 py-1.5 outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {loading && <p className="py-20 text-center text-[#6A7282]">Loading...</p>}
          {error && <p className="py-20 text-center text-red-500">{error}</p>}
          {!loading && !error && filtered.length === 0 && (
            <p className="py-20 text-center text-[#6A7282]">No products found</p>
          )}

          <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  onClick={() => setPage(number)}
                  className={`h-9 w-9 rounded text-sm ${
                    page === number ? "bg-[#16A34A] text-white" : "border border-[#E5E7EB] bg-white text-[#4A5565]"
                  }`}
                >
                  {number}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
