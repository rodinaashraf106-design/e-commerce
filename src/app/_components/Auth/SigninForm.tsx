"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { Mail, Lock, Eye, EyeOff, ShoppingCart } from "lucide-react";

const validationSchema = Yup.object({
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function SigninForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [keepSigned, setKeepSigned] = useState(false);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignin(values: { email: string; password: string }) {
    setApiError("");
    setLoading(true);
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (data.message === "success") {
        if (keepSigned) {
          localStorage.setItem("token", data.token);
        } else {
          sessionStorage.setItem("token", data.token);
        }
        router.push("/");
      } else {
        setApiError(data.message || "Something went wrong");
      }
    } catch {
      setApiError("Something went wrong");
    }
    setLoading(false);
  }

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: validationSchema,
    onSubmit: handleSignin,
  });

  const inputWrap =
    "mt-1 flex items-center gap-2 rounded-md border border-[#E5E7EB] px-3 py-2.5 focus-within:border-[#16A34A]";
  const inputClass = "w-full bg-transparent text-sm outline-none";

  return (
    <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-lg sm:p-8">
      <div className="flex items-center justify-center gap-2 text-xl font-bold text-[#101828]">
        <ShoppingCart size={22} className="text-[#16A34A]" />
        Fresh<span className="text-[#16A34A]">Cart</span>
      </div>
      <h2 className="mt-3 text-center text-xl font-bold text-[#101828]">Welcome Back!</h2>
      <p className="mt-1 text-center text-sm text-[#6A7282]">
        Sign in to continue your fresh shopping experience
      </p>

      <div className="mt-5 space-y-3">
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-md border border-[#E5E7EB] py-2.5 text-sm font-medium">
          <FcGoogle size={18} /> Continue with Google
        </button>
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-md border border-[#E5E7EB] py-2.5 text-sm font-medium">
          <FaFacebook size={18} className="text-[#1877F2]" /> Continue with Facebook
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-[11px] text-[#6A7282]">
        <span className="h-px flex-1 bg-[#E5E7EB]" /> OR CONTINUE WITH EMAIL <span className="h-px flex-1 bg-[#E5E7EB]" />
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-[#364153]">Email Address</label>
          <div className={inputWrap}>
            <Mail size={16} className="text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={inputClass}
            />
          </div>
          {formik.touched.email && formik.errors.email && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-[#364153]">Password</label>
            <span className="cursor-pointer text-xs text-[#16A34A]">Forgot Password?</span>
          </div>
          <div className={inputWrap}>
            <Lock size={16} className="text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={inputClass}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {formik.touched.password && formik.errors.password && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.password}</p>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-[#4A5565]">
          <input
            type="checkbox"
            checked={keepSigned}
            onChange={(e) => setKeepSigned(e.target.checked)}
            className="accent-[#16A34A]"
          />
          Keep me signed in
        </label>

        {apiError && <p className="rounded bg-red-50 p-2 text-sm text-red-500">{apiError}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[#16A34A] py-3 font-semibold text-white hover:bg-[#15803D] disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#6A7282]">
        New to FreshCart?{" "}
        <Link href="/signup" className="font-medium text-[#16A34A]">
          Create an account
        </Link>
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-4 border-t border-[#E5E7EB] pt-4 text-xs text-[#6A7282]">
        <span>SSL Secured</span>
        <span>50K+ Users</span>
        <span>4.9 Rating</span>
      </div>
    </div>
  );
}
