"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Minus, Plus, Trash2, Lock, Tag, Truck, ShieldCheck, ArrowLeft, Gift } from "lucide-react";
import { getToken } from "@/lib/token";
import type { Cart } from "@/types/cart";

const API = "https://ecommerce.routemisr.com/api/v1/cart";

export default function CartContent() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCart() {
      const token = getToken();
      if (!token) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(API, { headers: { token: token } });
        const data = await res.json();
        setCart(data.data || null);
      } catch {
        setError("Could not load your cart");
      }
      setLoading(false);
    }
    loadCart();
  }, []);

  async function changeCount(productId: string, count: number) {
    const token = getToken();
    if (!token || count < 1) return;
    const res = await fetch(`${API}/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", token: token },
      body: JSON.stringify({ count: count }),
    });
    const data = await res.json();
    if (data.data) setCart(data.data);
  }

  async function removeItem(productId: string) {
    const token = getToken();
    if (!token) return;
    const res = await fetch(`${API}/${productId}`, {
      method: "DELETE",
      headers: { token: token },
    });
    const data = await res.json();
    if (data.data) setCart(data.data);
  }

  async function clearCart() {
    const token = getToken();
    if (!token) return;
    await fetch(API, { method: "DELETE", headers: { token: token } });
    setCart(null);
  }

  if (loading) {
    return <p className="py-20 text-center text-[#6A7282]">Loading...</p>;
  }

  if (!loggedIn) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#6A7282]">Please sign in to see your cart</p>
        <Link href="/signin" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  const items = cart?.products ?? [];

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <ShoppingCart size={60} className="mx-auto text-gray-300" />
        <p className="mt-4 text-[#6A7282]">{error || "Your cart is empty"}</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
          Start Shopping
        </Link>
      </div>
    );
  }

  const itemsCount = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs text-[#6A7282]">
        <Link href="/" className="hover:text-[#16A34A]">Home</Link> / <span className="text-[#101828]">Shopping Cart</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#16A34A] text-white">
          <ShoppingCart size={20} />
        </span>
        <h1 className="text-2xl font-bold text-[#101828]">Shopping Cart</h1>
      </div>
      <p className="mt-1 text-sm text-[#6A7282]">
        You have <span className="font-semibold text-[#16A34A]">{itemsCount} items</span> in your cart
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex flex-col gap-4 rounded-lg border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center">
                <div className="flex flex-col items-center gap-2">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={90}
                    height={90}
                    className="h-[90px] w-[90px] object-contain"
                  />
                  <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] text-[#16A34A]">In Stock</span>
                </div>

                <div className="flex-1">
                  <Link href={`/products/${item.product._id}`} className="font-medium text-[#101828] hover:text-[#16A34A]">
                    {item.product.title}
                  </Link>
                  <div className="mt-1">
                    <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] text-[#16A34A]">
                      {item.product.category.name}
                    </span>
                  </div>
                  <p className="mt-2 font-bold text-[#16A34A]">
                    {item.price} EGP <span className="text-xs font-normal text-[#6A7282]">per unit</span>
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => changeCount(item.product._id, item.count - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-[#E5E7EB]"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.count}</span>
                    <button
                      onClick={() => changeCount(item.product._id, item.count + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded bg-[#16A34A] text-white"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="text-right">
                    <p className="text-xs text-[#6A7282]">Total</p>
                    <p className="text-lg font-bold text-[#101828]">{item.price * item.count} EGP</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.product._id)}
                    className="flex h-8 w-8 items-center justify-center rounded bg-red-50 text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <Link href="/" className="flex items-center gap-1 text-[#16A34A]">
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
            <button onClick={clearCart} className="flex items-center gap-1 text-[#6A7282] hover:text-red-500">
              <Trash2 size={14} /> Clear all items
            </button>
          </div>
        </div>

        <div className="h-fit overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
          <div className="bg-gradient-to-r from-[#16A34A] to-[#15803D] p-4 text-white">
            <p className="flex items-center gap-2 font-semibold">
              <Gift size={16} /> Order Summary
            </p>
            <p className="text-xs text-green-100">{itemsCount} items in your cart</p>
          </div>

          <div className="p-4 text-sm">
            <div className="flex items-center gap-2 rounded-lg bg-[#F0FDF4] p-3">
              <Truck size={18} className="text-[#16A34A]" />
              <div>
                <p className="font-semibold text-[#16A34A]">Free Shipping!</p>
                <p className="text-xs text-[#6A7282]">You qualify for free delivery</p>
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <span className="text-[#6A7282]">Subtotal</span>
              <span className="font-medium">{cart?.totalCartPrice} EGP</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-[#6A7282]">Shipping</span>
              <span className="font-medium text-[#16A34A]">FREE</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-[#E5E7EB] pt-3 text-base font-bold">
              <span>Total</span>
              <span>{cart?.totalCartPrice} EGP</span>
            </div>

            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] py-2.5 text-[#4A5565]">
              <Tag size={14} /> Apply Promo Code
            </button>

            <Link
              href="/checkout"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-3 font-semibold text-white hover:bg-[#15803D]"
            >
              <Lock size={14} /> Secure Checkout
            </Link>

            <div className="mt-4 flex justify-center gap-4 text-xs text-[#6A7282]">
              <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-[#16A34A]" /> Secure Payment</span>
              <span className="flex items-center gap-1"><Truck size={12} className="text-[#16A34A]" /> Fast Delivery</span>
            </div>
            <Link href="/" className="mt-3 block text-center text-xs text-[#16A34A]">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
