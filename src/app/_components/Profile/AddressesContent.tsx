"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Plus, Trash2 } from "lucide-react";
import { getToken } from "@/lib/token";
import AccountLayout from "@/app/_components/Profile/AccountLayout";

const API = "https://ecommerce.routemisr.com/api/v1/addresses";

type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

const inputStyle =
  "mt-1 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500";

export default function AddressesContent() {
  const [token, setToken] = useState("");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");

  async function loadAddresses(t: string) {
    try {
      const res = await fetch(API, { headers: { token: t } });
      const data = await res.json();
      setAddresses(data.data || []);
    } catch {
      setError("Could not load your addresses");
    }
    setLoading(false);
  }

  useEffect(() => {
    async function start() {
      const t = getToken();
      if (t) {
        setToken(t);
        await loadAddresses(t);
      } else {
        setLoading(false);
      }
    }
    start();
  }, []);

  async function addAddress(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", token: token },
        body: JSON.stringify({ name, details, phone, city }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setName("");
        setCity("");
        setDetails("");
        setPhone("");
        setShowForm(false);
        loadAddresses(token);
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch {
      setError("Something went wrong");
    }
  }

  async function deleteAddress(id: string) {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE", headers: { token: token } });
      loadAddresses(token);
    } catch {
      setError("Could not delete the address");
    }
  }

  if (!loading && !token) {
    return (
      <main className="py-20 text-center">
        <p className="text-gray-500">Please sign in to see your addresses</p>
        <Link href="/signin" className="mt-4 inline-block rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white">
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <AccountLayout active="addresses">

      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>
          <p className="text-sm text-gray-500">Manage your saved delivery addresses</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex shrink-0 items-center gap-1 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
        >
          <Plus size={14} /> Add Address
        </button>
      </div>

      {error && <p className="mt-4 rounded bg-red-50 p-2 text-sm text-red-500">{error}</p>}

      {showForm && (
        <form onSubmit={addAddress} className="mt-5 space-y-4 rounded-xl border border-gray-200 p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Address Name</label>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Home, Work..." className={inputStyle} />
            </div>
            <div>
              <label className="text-sm font-medium">City</label>
              <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Cairo" className={inputStyle} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Details</label>
            <input required value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Street, building, floor..." className={inputStyle} />
          </div>
          <div>
            <label className="text-sm font-medium">Phone</label>
            <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" className={inputStyle} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
              Save Address
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <p className="py-10 text-center text-gray-500">Loading...</p>}

      {!loading && addresses.length === 0 && (
        <div className="py-12 text-center text-gray-500">
          <MapPin size={48} className="mx-auto text-gray-300" />
          <p className="mt-3">You have no saved addresses yet</p>
        </div>
      )}

      <div className="mt-5 space-y-3">
        {addresses.map((address) => (
          <div key={address._id} className="flex items-start justify-between gap-3 rounded-xl border border-gray-200 p-4">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <MapPin size={16} />
              </span>
              <div className="min-w-0 text-sm">
                <p className="font-semibold text-gray-900">{address.name}</p>
                <p className="text-gray-500">{address.details}</p>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Phone size={12} /> {address.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {address.city}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => deleteAddress(address._id)}
              aria-label="Delete address"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-500 hover:bg-red-100"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </AccountLayout>
  );
}
