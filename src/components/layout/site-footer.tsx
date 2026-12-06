import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="bg-ink py-12 text-white sm:py-14">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="MINOVA trang chủ" className="inline-flex items-center text-xl font-display font-extrabold tracking-[-.07em]">
              MINOV<span className="text-brand">A</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">Technology for What's Next. Chọn đúng thiết bị, mở lối cho những điều tiếp theo.</p>
          </div>
          <div>
            <h3 className="text-sm font-bold">Sản phẩm</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/55">
              <Link href="/products?category=apple-laptop" className="hover:text-white">Laptop Apple</Link>
              <Link href="/products?category=windows-laptop" className="hover:text-white">Laptop Windows</Link>
              <Link href="/products?category=monitors" className="hover:text-white">Màn hình</Link>
              <Link href="/products?category=accessories" className="hover:text-white">Phụ kiện</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Hỗ trợ</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/55">
              <Link href="/contact" className="hover:text-white">Liên hệ</Link>
              <Link href="/shipping" className="hover:text-white">Giao hàng</Link>
              <Link href="/warranty" className="hover:text-white">Bảo hành</Link>
              <Link href="/returns" className="hover:text-white">Đổi trả</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Kết nối</h3>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm text-orange-300 hover:text-white">Liên hệ MINOVA <ArrowUpRight size={15}/></Link>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-xs text-white/35">
          <p>© {new Date().getFullYear()} MINOVA. All rights reserved.</p>
          <p>Technology for What's Next.</p>
        </div>
      </Container>
    </footer>
  );
}
