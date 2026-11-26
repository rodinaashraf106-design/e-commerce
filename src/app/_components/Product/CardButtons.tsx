"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus, FaRegHeart, FaHeart } from "react-icons/fa";
import { getToken } from "@/lib/token";

const API = "https://ecommerce.routemisr.com/api/v1";

export function AddToCartButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function addToCart() {
    const token = getToken();
    if (!token) {
      router.push("/signin");
      return;
    }
    setLoading(true);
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
    setLoading(false);
  }

  return (
    <button
      onClick={addToCart}
      disabled={loading}
      className="bg-[#16A34A] rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer disabled:opacity-60"
    >
      <FaPlus className="text-white" size={14} />
    </button>
  );
}

export function WishlistButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [liked, setLiked] = useState(false);

  async function toggleWishlist() {
    const token = getToken();
    if (!token) {
      router.push("/signin");
      return;
    }
    try {
      if (liked) {
        await fetch(`${API}/wishlist/${productId}`, { method: "DELETE", headers: { token: token } });
        setLiked(false);
      } else {
        await fetch(`${API}/wishlist`, {
          method: "POST",
          headers: { "Content-Type": "application/json", token: token },
          body: JSON.stringify({ productId: productId }),
        });
        setLiked(true);
      }
    } catch {
      alert("Something went wrong");
    }
  }

  return (
    <button onClick={toggleWishlist} className="cursor-pointer">
      {liked ? (
        <FaHeart className="w-[16px] h-[14px] text-red-500" />
      ) : (
        <FaRegHeart className="w-[16px] h-[14px] text-[#4A5565] hover:text-red-500" />
      )}
    </button>
  );
}
