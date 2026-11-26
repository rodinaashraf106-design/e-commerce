"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Package, ChevronDown, ChevronUp, Calendar, Boxes, MapPin, Phone, CreditCard, Banknote } from "lucide-react";
import { getToken, getUserId } from "@/lib/token";
import type { Order } from "@/types/order";

export default function OrdersContent() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [openId, setOpenId] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      const token = getToken();
      if (!token) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }
      try {
        const userId = getUserId(token);
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setOrders(data.reverse());
        }
      } catch {
        setError("Could not load your orders");
      }
      setLoading(false);
    }
    loadOrders();
  }, []);

  if (loading) {
    return <p className="py-20 text-center text-[#6A7282]">Loading...</p>;
  }

  if (!loggedIn) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#6A7282]">Please sign in to see your orders</p>
        <Link href="/signin" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs text-[#6A7282]">
        <Link href="/" className="hover:text-[#16A34A]">Home</Link> / <span className="text-[#101828]">My Orders</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#16A34A] text-white">
            <Package size={20} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-[#101828]">My Orders</h1>
            <p className="text-sm text-[#6A7282]">Track and manage your {orders.length} orders</p>
          </div>
        </div>
        <Link href="/" className="hidden text-sm text-[#16A34A] sm:block">Continue Shopping</Link>
      </div>

      {error && <p className="mt-6 text-red-500">{error}</p>}

      {!error && orders.length === 0 && (
        <div className="py-16 text-center">
          <Package size={60} className="mx-auto text-gray-300" />
          <p className="mt-4 text-[#6A7282]">You have no orders yet</p>
          <Link href="/" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
            Start Shopping
          </Link>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {orders.map((order) => {
          const isOpen = openId === order._id;
          const firstItem = order.cartItems[0];
          const itemsCount = order.cartItems.reduce((sum, item) => sum + item.count, 0);
          const subtotal = order.totalOrderPrice - (order.shippingPrice || 0);

          return (
            <div key={order._id} className="rounded-lg border border-[#E5E7EB] bg-white p-4">
              <div className="flex flex-wrap items-center gap-4">
                {firstItem && (
                  <Image
                    src={firstItem.product.imageCover}
                    alt={firstItem.product.title}
                    width={60}
                    height={60}
                    className="h-[60px] w-[60px] object-contain"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      order.isDelivered ? "bg-[#DCFCE7] text-[#16A34A]" : "bg-orange-100 text-orange-500"
                    }`}
                  >
                    {order.isDelivered ? "Delivered" : "Processing"}
                  </span>
                  <p className="mt-1 font-bold text-[#101828]">#{order.id}</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6A7282]">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Boxes size={12} /> {itemsCount} items
                    </span>
                    {order.shippingAddress && (
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {order.shippingAddress.city}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-lg font-bold text-[#101828]">
                    {order.totalOrderPrice} <span className="text-xs font-normal text-[#6A7282]">EGP</span>
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded bg-gray-100 text-gray-500">
                    {order.paymentMethodType === "cash" ? <Banknote size={14} /> : <CreditCard size={14} />}
                  </span>
                  <button
                    onClick={() => setOpenId(isOpen ? "" : order._id)}
                    className="flex items-center gap-1 rounded-md bg-[#16A34A] px-3 py-1.5 text-xs font-medium text-white"
                  >
                    {isOpen ? "Hide" : "Details"} {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="mt-4 border-t border-[#E5E7EB] pt-4">
                  <p className="mb-2 text-sm font-semibold text-[#101828]">Order Items</p>
                  <div className="space-y-2">
                    {order.cartItems.map((item) => (
                      <div key={item._id} className="flex items-center gap-3 rounded-lg bg-[#F9FAFB] p-2">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          width={40}
                          height={40}
                          className="h-10 w-10 object-contain"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#101828]">{item.product.title}</p>
                          <p className="text-xs text-[#6A7282]">{item.count} x {item.price} EGP</p>
                        </div>
                        <span className="text-sm font-bold">{item.count * item.price} EGP</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg bg-[#F0F9FF] p-4 text-sm">
                      <p className="mb-2 font-semibold text-[#101828]">Delivery Address</p>
                      {order.shippingAddress ? (
                        <div className="space-y-1 text-xs text-[#4A5565]">
                          <p className="font-medium">{order.shippingAddress.city}</p>
                          <p>{order.shippingAddress.details}</p>
                          <p className="flex items-center gap-1"><Phone size={11} /> {order.shippingAddress.phone}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-[#6A7282]">No address</p>
                      )}
                    </div>

                    <div className="rounded-lg bg-[#FEF9C3] p-4 text-sm">
                      <p className="mb-2 font-semibold text-[#101828]">Order Summary</p>
                      <div className="flex justify-between text-xs text-[#4A5565]">
                        <span>Subtotal</span><span>{subtotal} EGP</span>
                      </div>
                      <div className="mt-1 flex justify-between text-xs text-[#4A5565]">
                        <span>Shipping</span><span>{order.shippingPrice ? `${order.shippingPrice} EGP` : "Free"}</span>
                      </div>
                      <div className="mt-2 flex justify-between border-t border-yellow-200 pt-2 font-bold">
                        <span>Total</span><span>{order.totalOrderPrice} EGP</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
