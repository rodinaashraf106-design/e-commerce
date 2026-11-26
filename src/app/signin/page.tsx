import { ShoppingCart, Truck, ShieldCheck, Headset } from "lucide-react";
import SigninForm from "@/app/_components/Auth/SigninForm";

export default function SigninPage() {
  return (
    <main className="mx-auto grid w-full max-w-[1000px] items-center gap-10 px-4 py-10 lg:grid-cols-2">
      <div className="text-center">
        <div className="flex h-[260px] items-center justify-center rounded-xl bg-[#F0FDF4] shadow-md sm:h-[320px]">
          <ShoppingCart size={140} strokeWidth={1.2} className="text-[#16A34A]" />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-[#101828]">FreshCart - Your One-Stop Shop for Fresh Products</h1>
        <p className="mt-2 text-sm text-[#4A5565]">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-[#6A7282]">
          <span className="flex items-center gap-1"><Truck size={14} className="text-[#16A34A]" /> Free Delivery</span>
          <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-[#16A34A]" /> Secure Payment</span>
          <span className="flex items-center gap-1"><Headset size={14} className="text-[#16A34A]" /> 24/7 Support</span>
        </div>
      </div>

      <SigninForm />
    </main>
  );
}
