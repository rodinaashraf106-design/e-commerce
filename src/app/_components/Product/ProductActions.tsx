"use client";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Zap, Heart, Share2 } from "lucide-react";

export default function ProductActions({
  productId,
  price,
  stock,
}: {
  productId: string;
  price: number;
  stock: number;
}) {
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");

  async function addToCart() {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      setMessage("Please sign in first");
      return;
    }
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json", token: token },
        body: JSON.stringify({ productId: productId }),
      });
      const data = await res.json();
      setMessage(data.message || "Added to cart");
    } catch {
      setMessage("Something went wrong");
    }
  }

  return (
    <div>
      <p className="mt-5 text-sm font-medium text-[#364153]">Quantity</p>
      <div className="mt-2 flex items-center gap-4">
        <div className="flex items-center rounded-lg border border-[#E5E7EB]">
          <button onClick={() => setCount(Math.max(1, count - 1))} className="p-3 hover:text-[#16A34A]">
            <Minus size={14} />
          </button>
          <span className="w-10 text-center font-medium">{count}</span>
          <button onClick={() => setCount(Math.min(stock, count + 1))} className="p-3 hover:text-[#16A34A]">
            <Plus size={14} />
          </button>
        </div>
        <span className="text-sm text-[#6A7282]">{stock} available</span>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-lg bg-[#F9FAFB] px-4 py-3">
        <span className="text-sm text-[#6A7282]">Total Price</span>
        <span className="text-xl font-bold text-[#16A34A]">{(price * count).toFixed(2)} EGP</span>
      </div>

      <button
        onClick={addToCart}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-3 font-semibold text-white hover:bg-[#15803D]"
      >
        <ShoppingCart size={16} /> Add to Cart
      </button>
      <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#101828] py-3 font-semibold text-white">
        <Zap size={16} /> Buy Now
      </button>

      {message && <p className="mt-2 text-sm text-[#6A7282]">{message}</p>}

      <div className="mt-3 flex gap-2">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] py-2.5 text-sm text-[#364153] hover:text-[#16A34A]">
          <Heart size={15} /> Add to Wishlist
        </button>
        <button className="rounded-lg border border-[#E5E7EB] px-3 text-[#364153] hover:text-[#16A34A]">
          <Share2 size={15} />
        </button>
      </div>
    </div>
  );
}
