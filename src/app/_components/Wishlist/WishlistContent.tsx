"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { getToken } from "@/lib/token";
import type { Product } from "@/types/product";

const API = "https://ecommerce.routemisr.com/api/v1";

export default function WishlistContent() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWishlist() {
      const token = getToken();
      if (!token) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API}/wishlist`, { headers: { token: token } });
        const data = await res.json();
        setItems(data.data || []);
      } catch {
        setError("Could not load your wishlist");
      }
      setLoading(false);
    }
    loadWishlist();
  }, []);

  async function removeItem(productId: string) {
    const token = getToken();
    if (!token) return;
    await fetch(`${API}/wishlist/${productId}`, { method: "DELETE", headers: { token: token } });
    setItems(items.filter((item) => item._id !== productId));
  }

  async function addToCart(productId: string) {
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(`${API}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token: token },
        body: JSON.stringify({ productId: productId }),
      });
      const data = await res.json();
      alert(data.message);
    } catch {
      alert("Something went wrong");
    }
  }

  if (loading) {
    return <p className="py-20 text-center text-[#6A7282]">Loading...</p>;
  }

  if (!loggedIn) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#6A7282]">Please sign in to see your wishlist</p>
        <Link href="/signin" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs text-[#6A7282]">
        <Link href="/" className="hover:text-[#16A34A]">Home</Link> / <span className="text-[#101828]">Wishlist</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">
          <Heart size={20} fill="currentColor" />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-[#101828]">My Wishlist</h1>
          <p className="text-sm text-[#6A7282]">{items.length} items saved</p>
        </div>
      </div>

      {error && <p className="mt-6 text-red-500">{error}</p>}

      {!error && items.length === 0 && (
        <div className="py-16 text-center">
          <Heart size={60} className="mx-auto text-gray-300" />
          <p className="mt-4 text-[#6A7282]">Your wishlist is empty</p>
          <Link href="/shop" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
            Browse Products
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
          <div className="hidden grid-cols-[3fr_1fr_1fr_1.5fr] bg-[#F9FAFB] px-4 py-3 text-xs font-semibold text-[#6A7282] md:grid">
            <span>Product</span>
            <span>Price</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {items.map((item) => (
            <div
              key={item._id}
              className="grid grid-cols-1 items-center gap-3 border-t border-[#E5E7EB] px-4 py-4 md:grid-cols-[3fr_1fr_1fr_1.5fr]"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={item.imageCover}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
                <div className="min-w-0">
                  <Link href={`/products/${item._id}`} className="line-clamp-2 text-sm font-medium text-[#101828] hover:text-[#16A34A]">
                    {item.title}
                  </Link>
                  <p className="text-xs text-[#6A7282]">{item.category?.name}</p>
                </div>
              </div>

              <p className="text-sm font-bold text-[#101828]">{item.priceAfterDiscount ?? item.price} EGP</p>

              <div>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    item.quantity > 0 ? "bg-[#DCFCE7] text-[#16A34A]" : "bg-red-50 text-red-500"
                  }`}
                >
                  {item.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => addToCart(item._id)}
                  disabled={item.quantity === 0}
                  className="flex items-center gap-1 rounded-md bg-[#16A34A] px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
                >
                  <ShoppingCart size={12} /> Add to Cart
                </button>
                <button onClick={() => removeItem(item._id)} className="text-gray-400 hover:text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link href="/shop" className="mt-4 inline-block text-sm text-[#16A34A]">
        ← Continue Shopping
      </Link>
    </div>
  );
}
