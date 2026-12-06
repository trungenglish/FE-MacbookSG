import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function HeroBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F1F0F2]">
      <div className="absolute inset-y-0 right-0 -z-10 w-[68%] bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,90,0,.24),transparent_52%),linear-gradient(125deg,transparent_18%,#FF6A1A_58%,#141416_100%)]" />
      <div className="absolute inset-y-0 right-0 -z-10 w-[62%] bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      <Container className="grid min-h-[390px] items-center gap-6 py-12 md:min-h-[430px] md:grid-cols-[.92fr_1.08fr] md:py-14">
        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-brand-accessible">| Công nghệ vượt trội</p>
          <h1 className="mt-4 font-display text-[38px] font-extrabold leading-[1.08] tracking-[-.055em] text-ink sm:text-5xl lg:text-[54px]">Chọn công nghệ.<br/>Mở lối tương lai.</h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">Khám phá MacBook, laptop và phụ kiện chính hãng với trải nghiệm mua sắm tốt nhất.</p>
          <Link href="/products" className="focus-ring mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-accessible px-6 text-sm font-bold text-white transition-colors hover:bg-[#9A3412]">Khám phá sản phẩm <ArrowRight size={17}/></Link>
        </div>
        <div className="relative min-h-[220px] sm:min-h-[290px]">
          <div className="absolute inset-0 rounded-full bg-orange-300/20 blur-3xl"/>
          <div role="img" aria-label="Laptop cao cấp trong không gian studio ánh sáng cam" className="absolute inset-0 bg-contain bg-center bg-no-repeat drop-shadow-[0_24px_28px_rgba(20,20,22,.22)]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1400&q=90')", backgroundBlendMode: "multiply" }} />
        </div>
      </Container>
      <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 gap-2 md:flex" aria-hidden="true"><span className="h-1 w-7 rounded-full bg-brand"/><span className="h-1 w-4 rounded-full bg-zinc-400"/><span className="h-1 w-4 rounded-full bg-zinc-400"/></div>
    </section>
  );
}
