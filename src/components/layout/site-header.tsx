"use client";

import { ArrowUpRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";

const links = [
  ["Trang chủ", "/"],
  ["MacBook", "/products?category=macbook"],
  ["iPhone", "/products?category=iphone"],
  ["iPad", "/products?category=ipad"],
  ["Phụ kiện", "/products?category=accessories"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[.06] bg-paper/90 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="MacbookSG trang chủ" className="focus-ring flex items-center gap-2.5 rounded-lg" onClick={() => setMenuOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-sm font-black text-white">M</span>
          <span className="text-lg font-black tracking-[-.06em]">Macbook<span className="text-brand-600">SG</span></span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Điều hướng chính">
          {links.map(([label, href]) => <Link key={href} href={href} className="focus-ring rounded text-[13px] font-semibold text-[#5f636b] transition hover:text-brand-700">{label}</Link>)}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link href="/products" aria-label="Tìm kiếm sản phẩm" className="focus-ring hidden h-10 w-10 items-center justify-center rounded-full text-[#4f535a] hover:bg-black/5 sm:flex"><Search size={19}/></Link>
          <Link href="/cart" aria-label="Giỏ hàng" className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-[#4f535a] hover:bg-black/5"><ShoppingBag size={19}/></Link>
          <Link href="/contact" className="focus-ring hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-bold text-white hover:bg-[#30343b] sm:inline-flex">Liên hệ <ArrowUpRight size={14}/></Link>
          <button type="button" aria-label={menuOpen ? "Đóng menu" : "Mở menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-[#4f535a] hover:bg-black/5 lg:hidden">
            {menuOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </Container>

      {menuOpen && <nav className="border-t border-line bg-paper px-5 py-3 shadow-soft lg:hidden" aria-label="Điều hướng di động">
        <div className="mx-auto grid max-w-content gap-1">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-white hover:text-brand-700">{label}</Link>)}
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-1 rounded-xl bg-brand-500 px-3 py-3 text-center text-sm font-bold text-white">Nhận tư vấn</Link>
        </div>
      </nav>}
    </header>
  );
}
