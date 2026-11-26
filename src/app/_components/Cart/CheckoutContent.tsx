"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MapPin, Home, Plus, CreditCard, Banknote, Lock, ArrowLeft, FileText, Phone, Building2 } from "lucide-react";
import { getToken } from "@/lib/token";
import type { Cart } from "@/types/cart";

const API = "https://ecommerce.routemisr.com/api/v1";

interface Address {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

const validationSchema = Yup.object({
  city: Yup.string().min(2, "City is too short").required("City is required"),
  details: Yup.string().min(10, "Enter the full street address").required("Street address is required"),
  phone: Yup.string()
    .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")
    .required("Phone number is required"),
});

export default function CheckoutContent() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [payment, setPayment] = useState("cash");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      const token = getToken();
      if (!token) {
        router.push("/signin");
        return;
      }
      try {
        const cartRes = await fetch(`${API}/cart`, { headers: { token: token } });
        const cartData = await cartRes.json();
        setCart(cartData.data || null);

        const addrRes = await fetch(`${API}/addresses`, { headers: { token: token } });
        const addrData = await addrRes.json();
        setAddresses(addrData.data || []);
      } catch {
        setError("Could not load checkout data");
      }
      setLoading(false);
    }
    loadData();
  }, [router]);

  async function placeOrder(values: { city: string; details: string; phone: string }) {
    const token = getToken();
    if (!token || !cart) return;
    setError("");
    setSending(true);

    const body = JSON.stringify({ shippingAddress: values });
    const headers = { "Content-Type": "application/json", token: token };

    try {
      if (payment === "cash") {
        const res = await fetch(`${API}/orders/${cart._id}`, { method: "POST", headers, body });
        const data = await res.json();
        if (data.status === "success") {
          router.push("/orders");
        } else {
          setError(data.message || "Something went wrong");
        }
      } else {
        const res = await fetch(
          `${API}/orders/checkout-session/${cart._id}?url=${window.location.origin}`,
          { method: "POST", headers, body }
        );
        const data = await res.json();
        if (data.status === "success") {
          window.location.href = data.session.url;
        } else {
          setError(data.message || "Something went wrong");
        }
      }
    } catch {
      setError("Something went wrong");
    }
    setSending(false);
  }

  const formik = useFormik({
    initialValues: { city: "", details: "", phone: "" },
    validationSchema: validationSchema,
    onSubmit: placeOrder,
  });

  function chooseSavedAddress(address: Address) {
    setSelectedAddress(address._id);
    formik.setValues({ city: address.city, details: address.details, phone: address.phone });
  }

  function useDifferentAddress() {
    setSelectedAddress("");
    formik.setValues({ city: "", details: "", phone: "" });
  }

  if (loading) {
    return <p className="py-20 text-center text-[#6A7282]">Loading...</p>;
  }

  const items = cart?.products ?? [];

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#6A7282]">Your cart is empty</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-[#16A34A] px-6 py-2.5 font-semibold text-white">
          Start Shopping
        </Link>
      </div>
    );
  }

  const inputWrap =
    "mt-1 flex items-center gap-2 rounded-md border border-[#E5E7EB] px-3 py-2.5 focus-within:border-[#16A34A]";
  const inputClass = "w-full bg-transparent text-sm outline-none";
  const cardHeader = "bg-gradient-to-r from-[#16A34A] to-[#15803D] px-5 py-3 text-white";

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs text-[#6A7282]">
        <Link href="/" className="hover:text-[#16A34A]">Home</Link> /{" "}
        <Link href="/cart" className="hover:text-[#16A34A]">Cart</Link> /{" "}
        <span className="text-[#101828]">Checkout</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#16A34A] text-white">
            <FileText size={20} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-[#101828]">Complete Your Order</h1>
            <p className="text-sm text-[#6A7282]">Review your items and complete your purchase</p>
          </div>
        </div>
        <Link href="/cart" className="hidden items-center gap-1 text-sm text-[#16A34A] sm:flex">
          <ArrowLeft size={14} /> Back to Cart
        </Link>
      </div>

      <form onSubmit={formik.handleSubmit} className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
            <div className={cardHeader}>
              <p className="flex items-center gap-2 font-semibold"><Home size={15} /> Shipping Address</p>
              <p className="text-xs text-green-100">Where should we deliver your order?</p>
            </div>

            <div className="space-y-4 p-5">
              {addresses.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-[#101828]">
                    <MapPin size={14} className="text-[#16A34A]" /> Saved Addresses
                  </p>
                  <div className="space-y-2">
                    {addresses.map((address) => (
                      <button
                        type="button"
                        key={address._id}
                        onClick={() => chooseSavedAddress(address)}
                        className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left ${
                          selectedAddress === address._id ? "border-[#16A34A] bg-[#F0FDF4]" : "border-[#E5E7EB]"
                        }`}
                      >
                        <MapPin size={16} className="mt-0.5 text-[#16A34A]" />
                        <div className="text-sm">
                          <p className="font-medium text-[#101828]">{address.name}</p>
                          <p className="text-xs text-[#6A7282]">{address.details}</p>
                          <p className="text-xs text-[#6A7282]">{address.phone} - {address.city}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={useDifferentAddress}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#16A34A] bg-[#F0FDF4] py-3 text-sm font-medium text-[#16A34A]"
                  >
                    <Plus size={14} /> Use a different address
                  </button>
                </div>
              )}

              <div className="rounded-lg bg-[#F0FDF4] p-3 text-xs">
                <p className="font-semibold text-[#16A34A]">Delivery Information</p>
                <p className="text-[#6A7282]">Please ensure your address is correct for smooth delivery</p>
              </div>

              <div>
                <label className="text-sm font-medium text-[#364153]">City <span className="text-red-500">*</span></label>
                <div className={inputWrap}>
                  <Building2 size={16} className="text-gray-400" />
                  <input
                    name="city"
                    placeholder="e.g. Cairo, Alexandria, Giza"
                    value={formik.values.city}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={inputClass}
                  />
                </div>
                {formik.touched.city && formik.errors.city && (
                  <p className="mt-1 text-xs text-red-500">{formik.errors.city}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-[#364153]">Street Address <span className="text-red-500">*</span></label>
                <textarea
                  name="details"
                  rows={3}
                  placeholder="Street name, building number, floor, apartment..."
                  value={formik.values.details}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="mt-1 w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm outline-none focus:border-[#16A34A]"
                />
                {formik.touched.details && formik.errors.details && (
                  <p className="mt-1 text-xs text-red-500">{formik.errors.details}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-[#364153]">Phone Number <span className="text-red-500">*</span></label>
                <div className={inputWrap}>
                  <Phone size={16} className="text-gray-400" />
                  <input
                    name="phone"
                    placeholder="01xxxxxxxxx"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={inputClass}
                  />
                </div>
                {formik.touched.phone && formik.errors.phone && (
                  <p className="mt-1 text-xs text-red-500">{formik.errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
            <div className={cardHeader}>
              <p className="flex items-center gap-2 font-semibold"><CreditCard size={15} /> Payment Method</p>
              <p className="text-xs text-green-100">Choose how you&apos;d like to pay</p>
            </div>

            <div className="space-y-3 p-5">
              <button
                type="button"
                onClick={() => setPayment("cash")}
                className={`flex w-full items-center gap-3 rounded-lg border-2 p-4 text-left ${
                  payment === "cash" ? "border-[#16A34A] bg-[#F0FDF4]" : "border-[#E5E7EB]"
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#16A34A] text-white">
                  <Banknote size={18} />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-[#101828]">Cash on Delivery</p>
                  <p className="text-xs text-[#6A7282]">Pay when your order arrives at your doorstep</p>
                </div>
                <span className={`h-5 w-5 rounded-full border-2 ${payment === "cash" ? "border-[#16A34A] bg-[#16A34A]" : "border-gray-300"}`} />
              </button>

              <button
                type="button"
                onClick={() => setPayment("online")}
                className={`flex w-full items-center gap-3 rounded-lg border-2 p-4 text-left ${
                  payment === "online" ? "border-[#16A34A] bg-[#F0FDF4]" : "border-[#E5E7EB]"
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                  <CreditCard size={18} />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-[#101828]">Pay Online</p>
                  <p className="text-xs text-[#6A7282]">Secure payment with Credit/Debit Card via Stripe</p>
                </div>
                <span className={`h-5 w-5 rounded-full border-2 ${payment === "online" ? "border-[#16A34A] bg-[#16A34A]" : "border-gray-300"}`} />
              </button>

              <div className="flex items-center gap-2 rounded-lg bg-[#F0FDF4] p-3 text-xs">
                <Lock size={14} className="text-[#16A34A]" />
                <div>
                  <p className="font-semibold text-[#16A34A]">Secure & Encrypted</p>
                  <p className="text-[#6A7282]">Your payment info is protected with 256-bit SSL encryption</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-fit overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
          <div className={cardHeader}>
            <p className="font-semibold">Order Summary</p>
            <p className="text-xs text-green-100">{items.length} items</p>
          </div>

          <div className="p-4 text-sm">
            <div className="max-h-[200px] space-y-2 overflow-y-auto">
              {items.map((item) => (
                <div key={item._id} className="flex items-center gap-3 rounded-lg bg-[#F9FAFB] p-2">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-[#101828]">{item.product.title}</p>
                    <p className="text-[11px] text-[#6A7282]">{item.count} x {item.price} EGP</p>
                  </div>
                  <span className="text-xs font-bold">{item.price * item.count}</span>
                </div>
              ))}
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

            {error && <p className="mt-3 rounded bg-red-50 p-2 text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-3 font-semibold text-white hover:bg-[#15803D] disabled:opacity-60"
            >
              <Lock size={14} /> {sending ? "Placing order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
