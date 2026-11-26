import { Star, Truck, ShieldCheck } from "lucide-react";
import { FaStar } from "react-icons/fa";
import SignupForm from "@/app/_components/Auth/SignupForm";

const benefits = [
  { icon: Star, title: "Premium Quality", text: "Premium quality products sourced from trusted suppliers" },
  { icon: Truck, title: "Fast Delivery", text: "Same-day delivery available in most areas" },
  { icon: ShieldCheck, title: "Secure Shopping", text: "Your data and payments are completely secure" },
];

export default function SignupPage() {
  return (
    <main className="mx-auto grid w-full max-w-[1000px] items-center gap-10 px-4 py-10 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold text-[#101828]">
          Welcome to <span className="text-[#16A34A]">FreshCart</span>
        </h1>
        <p className="mt-2 text-[#4A5565]">
          Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
        </p>

        <div className="mt-6 space-y-4">
          {benefits.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                <item.icon size={15} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#101828]">{item.title}</p>
                <p className="text-sm text-[#6A7282]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCFCE7] font-bold text-[#16A34A]">S</span>
            <div>
              <p className="text-sm font-semibold">Sarah Johnson</p>
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FaStar key={s} size={12} />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-2 text-sm italic text-[#4A5565]">
            &quot;FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the
            delivery is always on time. Highly recommended!&quot;
          </p>
        </div>
      </div>

      <SignupForm />
    </main>
  );
}
