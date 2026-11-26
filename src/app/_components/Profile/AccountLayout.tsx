import Link from "next/link";
import { User, MapPin, Settings, ChevronRight } from "lucide-react";

export default function AccountLayout({
  active,
  children,
}: {
  active: "addresses" | "settings";
  children: React.ReactNode;
}) {
  const linkBase = "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm";
  const activeStyle = "bg-green-50 font-medium text-green-600";
  const normalStyle = "hover:bg-gray-50";

  return (
    <main>

      <section className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-8 text-white">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-3 text-xs">
            <Link href="/">Home</Link> / My Account
          </p>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <User size={24} />
            </span>
            <div>
              <h1 className="text-2xl font-bold">My Account</h1>
              <p className="text-sm text-green-50">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-8 text-[#364153] lg:grid-cols-[250px_1fr]">

        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-4">
          <h2 className="mb-3 text-sm font-semibold text-gray-900">My Account</h2>
          <nav className="space-y-1">
            <Link href="/addresses" className={`${linkBase} ${active === "addresses" ? activeStyle : normalStyle}`}>
              <span className="flex items-center gap-2">
                <MapPin size={16} /> My Addresses
              </span>
              <ChevronRight size={14} />
            </Link>
            <Link href="/profile" className={`${linkBase} ${active === "settings" ? activeStyle : normalStyle}`}>
              <span className="flex items-center gap-2">
                <Settings size={16} /> Settings
              </span>
              <ChevronRight size={14} />
            </Link>
          </nav>
        </aside>

        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">{children}</div>
      </div>
    </main>
  );
}
