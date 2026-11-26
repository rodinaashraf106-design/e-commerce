import Link from "next/link";
import { ShoppingCart, Truck, RotateCcw, ShieldCheck, Headset, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const features = [
  { icon: Truck, title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: RotateCcw, title: "Easy Returns", text: "14-day return policy" },
  { icon: ShieldCheck, title: "Secure Payment", text: "100% secure checkout" },
  { icon: Headset, title: "24/7 Support", text: "Contact us anytime" },
];

const shopLinks = [
  { name: "All Products", href: "/shop" },
  { name: "Categories", href: "/categories" },
  { name: "Brands", href: "/brands" },
  { name: "Electronics", href: "/shop" },
  { name: "Men's Fashion", href: "/shop" },
  { name: "Women's Fashion", href: "/shop" },
];

const accountLinks = [
  { name: "My Account", href: "/signin" },
  { name: "Order History", href: "/orders" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Shopping Cart", href: "/cart" },
  { name: "Sign In", href: "/signin" },
  { name: "Create Account", href: "/signup" },
];

const supportLinks = ["Contact Us", "Help Center", "Shipping Info", "Returns & Refunds", "Track Order"];
const legalLinks = ["Privacy Policy", "Terms of Service", "Cookie Policy"];
const socialIcons = [FaFacebookF, FaTwitter, FaInstagram, FaYoutube];

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="bg-[#F0FDF4] py-6">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-4 lg:grid-cols-4">
          {features.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                <item.icon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#101828]">{item.title}</p>
                <p className="text-xs text-[#6A7282]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#101828] text-gray-300">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded bg-white px-3 py-2 text-xl font-bold text-[#101828]"
            >
              <ShoppingCart size={22} className="text-[#16A34A]" />
              FreshCart
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you
              the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-[#16A34A]" /> +1 (800) 123-4567
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-[#16A34A]" /> support@freshcart.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#16A34A]" /> 123 Commerce Street, New York, NY 10001
              </span>
            </div>
            <div className="mt-5 flex gap-3">
              {socialIcons.map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1E2939] hover:bg-[#16A34A]"
                >
                  <Icon size={14} />
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Shop</h3>
            <ul className="space-y-2 text-sm">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-[#16A34A]">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Account</h3>
            <ul className="space-y-2 text-sm">
              {accountLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-[#16A34A]">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Support</h3>
            <ul className="space-y-2 text-sm">
              {supportLinks.map((name) => (
                <li key={name} className="cursor-pointer hover:text-[#16A34A]">
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Legal</h3>
            <ul className="space-y-2 text-sm">
              {legalLinks.map((name) => (
                <li key={name} className="cursor-pointer hover:text-[#16A34A]">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1E2939]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-gray-500 md:flex-row">
            <p>© 2026 FreshCart. All rights reserved.</p>
            <p>Visa &nbsp; Mastercard &nbsp; PayPal</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
