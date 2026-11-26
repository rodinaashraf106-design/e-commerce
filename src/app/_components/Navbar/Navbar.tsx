
import Link from "next/link";
import {
  ShoppingCart,
  Search,
  Heart,
  Headset,
  UserRound,
  UserRoundPlus,
  Truck,
  Gift,
  Phone,
  Mail,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white text-[#21313c]">

      <div className="hidden min-h-[42px] items-center justify-between gap-4 border-b border-gray-200 px-4 text-[13px] text-[#6A7282] xl:flex xl:px-8 2xl:px-12">
        <div className="flex items-center gap-5 font-[Arial,sans-serif] text-[14px] font-medium leading-5">
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Truck size={15} className="shrink-0 text-[#0aad0a]" />
            Free Shipping on Orders 500 EGP
          </span>

          <span className="flex items-center gap-2 whitespace-nowrap">
            <Gift size={15} className="shrink-0 text-[#0aad0a]" />
            New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-3 font-[Arial,sans-serif] text-[14px] font-medium leading-5">
          <a
            href="tel:+18001234567"
            className="flex items-center gap-2 whitespace-nowrap hover:text-[#0aad0a]"
          >
            <Phone size={14} />
            +1 (800) 123-4567
          </a>

          <a
            href="mailto:support@freshcart.com"
            className="flex items-center gap-2 whitespace-nowrap border-l border-gray-200 pl-3 hover:text-[#0aad0a]"
          >
            <Mail size={14} />
            support@freshcart.com
          </a>

          <Link
            href="/signin"
            className="flex items-center gap-2 whitespace-nowrap border-l border-gray-200 pl-3 hover:text-[#0aad0a]"
          >
            <UserRound size={14} />
            Sign In
          </Link>

          <Link
            href="/signup"
            className="flex items-center gap-2 whitespace-nowrap border-l border-gray-200 pl-3 hover:text-[#0aad0a]"
          >
            <UserRoundPlus size={14} />
            Sign Up
          </Link>
        </div>
      </div>

      <nav className="mx-auto flex min-h-[68px] w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8 2xl:px-12">

        <Link href="/" className="flex shrink-0 items-center gap-2">
          <ShoppingCart
            size={30}
            strokeWidth={1.8}
            className="text-[#0aad0a]"
          />

          <span className="text-[24px] font-bold tracking-tight sm:text-[27px]">
            FreshCart
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6A7282] hover:bg-[#F0FDF4]"
          >
            <Heart size={23} />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6A7282] hover:bg-[#F0FDF4]"
          >
            <ShoppingCart size={24} />
          </Link>

          <div
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0aad0a] text-white"
          >
            <Menu size={23} />
          </div>
        </div>

        <form
          action="/shop"
          method="GET"
          className="order-3 flex h-[44px] w-full hidden min-w-0 items-center lg:flex rounded-full border border-gray-200 pl-4 pr-1.5 sm:h-[46px] lg:order-none lg:w-[320px] lg:shrink lg:px-3 xl:w-[380px] 2xl:w-[420px] "
        >
          <input
            type="search"
            name="search"
            placeholder="Search for products, brands and more..."
            className="min-w-0 flex-1 bg-transparent font-[Arial,sans-serif] text-[14px] font-medium leading-5 text-[#6A7282] outline-none placeholder:text-gray-400 "
          />

          <button
            type="submit"
            aria-label="Search"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0aad0a] text-white"
          >
            <Search size={19} />
          </button>
        </form>

        <div className="hidden min-w-0 items-center justify-between gap-3 lg:flex xl:gap-4 2xl:gap-6">
          <Link
            href="/"
            className="whitespace-nowrap font-[Arial,sans-serif] text-[14px] font-medium leading-5 text-[#6A7282] hover:text-[#0aad0a] xl:text-base"
          >
            Home
          </Link>

          <Link
            href="/shop"
            className="whitespace-nowrap font-[Arial,sans-serif] text-[14px] font-medium leading-5 text-[#6A7282] hover:text-[#0aad0a] xl:text-base"
          >
            Shop
          </Link>

          <div className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded hover:text-[#0aad0a] px-2 py-2 font-[Arial,sans-serif] text-[14px] font-medium leading-5 text-[#6A7282] xl:text-base">
            Categories
            <ChevronDown size={15} />
          </div>

          <Link
            href="/brands"
            className="whitespace-nowrap font-[Arial,sans-serif] text-[14px] font-medium leading-5 text-[#6A7282] hover:text-[#0aad0a] xl:text-base"
          >
            Brands
          </Link>

          <Link
            href="/support"
            className="hidden shrink-0 items-center gap-2 xl:flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0FDF4] text-[#0aad0a]">
              <Headset size={21} />
            </span>

            <span className="flex flex-col font-[Arial,sans-serif] text-xs leading-4 text-[#6A7282]">
              <span>Support</span>
              <strong className="whitespace-nowrap text-[#21313c]">
                24/7 Help
              </strong>
            </span>
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#6A7282] hover:bg-[#F0FDF4] hover:text-[#0aad0a]"
          >
            <Heart size={23} />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#6A7282] hover:bg-[#F0FDF4] hover:text-[#0aad0a]"
          >
            <ShoppingCart size={24} />
          </Link>

          <Link
            href="/signin"
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#0aad0a] px-4 py-3 text-sm font-semibold text-white shadow-sm xl:px-5"
          >
            <UserRound size={16} />
            Sign In
          </Link>
        </div>
      </nav>
    </header>
  );
}
