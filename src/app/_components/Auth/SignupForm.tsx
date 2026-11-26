"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

function getStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

export default function SignupForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = getStrength(password);
  const strengthText = ["Weak", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["bg-red-500", "bg-red-500", "bg-yellow-500", "bg-green-400", "bg-[#16A34A]"][strength];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== rePassword) {
      setError("Passwords do not match");
      return;
    }
    if (!agree) {
      setError("Please accept the Terms of Service");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, rePassword, phone }),
      });
      const data = await res.json();

      if (data.message === "success") {
        router.push("/signin");
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch {
      setError("Network error, try again");
    }
    setLoading(false);
  }

  const inputClass =
    "mt-1 w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm outline-none focus:border-[#16A34A]";
  const labelClass = "text-sm font-medium text-[#364153]";

  return (
    <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-center text-2xl font-bold text-[#101828]">Create Your Account</h2>
      <p className="mt-1 text-center text-sm text-[#6A7282]">Start your fresh journey with us today</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#E5E7EB] py-2.5 text-sm font-medium">
          <FcGoogle size={18} /> Google
        </button>
        <button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#E5E7EB] py-2.5 text-sm font-medium">
          <FaFacebook size={18} className="text-[#1877F2]" /> Facebook
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-[#6A7282]">
        <span className="h-px flex-1 bg-[#E5E7EB]" /> or <span className="h-px flex-1 bg-[#E5E7EB]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Name <span className="text-red-500">*</span></label>
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Ali" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Email <span className="text-red-500">*</span></label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="ali@example.com" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Password <span className="text-red-500">*</span></label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="create a strong password" className={inputClass} />
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-gray-200">
              <div className={`h-full rounded-full ${strengthColor}`} style={{ width: `${strength * 25}%` }} />
            </div>
            <span className="text-xs text-[#6A7282]">{strengthText}</span>
          </div>
          <p className="mt-1 text-xs text-[#6A7282]">Must be at least 8 characters with numbers and symbols.</p>
        </div>

        <div>
          <label className={labelClass}>Confirm Password <span className="text-red-500">*</span></label>
          <input type="password" value={rePassword} onChange={(e) => setRePassword(e.target.value)} required placeholder="confirm your password" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Phone Number <span className="text-red-500">*</span></label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="01xxxxxxxxx" className={inputClass} />
        </div>

        <label className="flex items-start gap-2 text-sm text-[#4A5565]">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-[#16A34A]" />
          <span>
            I agree to the <span className="text-[#16A34A]">Terms of Service</span> and{" "}
            <span className="text-[#16A34A]">Privacy Policy</span>
          </span>
        </label>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[#16A34A] py-3 font-semibold text-white hover:bg-[#15803D] disabled:opacity-60"
        >
          {loading ? "Creating..." : "Create My Account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#6A7282]">
        Already have an account?{" "}
        <Link href="/signin" className="font-medium text-[#16A34A]">Sign In</Link>
      </p>
    </div>
  );
}
