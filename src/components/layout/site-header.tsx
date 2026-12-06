"use client";

import { Headset, Menu, Search, ShoppingCart, ShieldCheck, Truck, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useContext, useState } from "react";
import { CartContext } from "@/components/context/CartContext";
import { AuthContext } from "@/components/context/AuthContext";
import { Container } from "@/components/ui/container";

const links = [
  ["Laptop Apple", "/products?category=apple-laptop"],
  ["Laptop Windows", "/products?category=windows-laptop"],
  ["Phụ kiện", "/products?category=accessories"],
  ["Khuyến mãi", "/promotions"],
  ["Tin công nghệ", "/blog"]
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const cartItemCount = cart.reduce((total, item) => total + item.quantityCart, 0);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="bg-ink text-white">
        <Container className="flex min-h-8 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-1 text-[10px] font-medium sm:text-xs">
          <span className="inline-flex items-center gap-2"><Truck size={14} className="text-brand" /> Miễn phí giao hàng toàn quốc cho đơn từ 1.000.000₫</span>
          <span className="hidden items-center gap-2 md:inline-flex"><ShieldCheck size={14} className="text-brand" /> Bảo hành chính hãng 12 tháng</span>
          <Link href="/contact" className="inline-flex items-center gap-2 hover:text-orange-200"><Headset size={14} className="text-brand" /> Hỗ trợ tư vấn 24/7</Link>
        </Container>
      </div>

      <div className="border-b border-line">
        <Container className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="MINOVA trang chủ" className="focus-ring shrink-0 rounded-sm font-display text-[27px] font-extrabold tracking-[-.075em] text-ink">
            MINOV<span className="text-brand">A</span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Điều hướng chính">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="focus-ring whitespace-nowrap rounded-sm text-[13px] font-semibold text-ink transition-colors duration-150 hover:text-brand-700">
                {label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex min-w-0 items-center justify-end gap-2">
            <form action="/products" role="search" className="hidden h-10 w-[min(28vw,280px)] items-center gap-2 rounded-full border border-line bg-paper px-3 sm:flex">
              <Search size={17} className="shrink-0 text-muted" />
              <input name="q" aria-label="Tìm kiếm sản phẩm" placeholder="Tìm kiếm sản phẩm..." className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-zinc-400" />
            </form>
            <Link href={user.isAuthenticated ? "/account" : "/login"} aria-label="Tài khoản" className="focus-ring flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition hover:bg-paper hover:text-brand-700"><UserRound size={21}/></Link>
            <Link href="/cart" aria-label={`Giỏ hàng, ${cartItemCount} sản phẩm`} className="focus-ring relative flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition hover:bg-paper hover:text-brand-700"><ShoppingCart size={21}/>{cartItemCount > 0 && <span className="absolute right-0 top-0 flex size-[18px] items-center justify-center rounded-full bg-brand-700 text-[10px] font-bold text-white">{cartItemCount > 99 ? "99+" : cartItemCount}</span>}</Link>
            <button type="button" aria-label={menuOpen ? "Đóng menu" : "Mở menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)} className="focus-ring flex size-10 shrink-0 items-center justify-center rounded-full text-ink hover:bg-paper xl:hidden">
              {menuOpen ? <X size={21}/> : <Menu size={21}/>}
            </button>
          </div>
        </Container>
      </div>

      {menuOpen && (
        <nav className="border-b border-line bg-white px-4 py-3 shadow-soft xl:hidden" aria-label="Điều hướng di động">
          <div className="mx-auto grid max-w-content gap-1">
            <form action="/products" role="search" className="mb-2 flex h-11 items-center gap-2 rounded-md border border-line bg-paper px-3 sm:hidden">
              <Search size={17} className="text-muted"/>
              <input name="q" aria-label="Tìm kiếm sản phẩm" placeholder="Tìm kiếm sản phẩm..." className="min-w-0 flex-1 bg-transparent text-sm outline-none"/>
            </form>
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 text-sm font-semibold text-ink hover:bg-paper hover:text-brand-700">{label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
