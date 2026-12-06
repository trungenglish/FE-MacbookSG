import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { HeroBanner } from "@/features/home/components/hero-banner";
import { CategorySection } from "@/features/home/components/category-section";
import { FeaturedProducts } from "@/features/home/components/featured-products";
import { ConsultationBanner } from "@/features/home/components/consultation-banner";
import { TrustSection } from "@/features/home/components/trust-section";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      <ConsultationBanner />
      <TrustSection />
      <section className="pb-12 pt-4">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-7 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.12em] text-brand-accessible">MINOVA · Technology for What's Next</p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">Cần tư vấn chọn thiết bị phù hợp?</h2>
              <p className="mt-1 text-sm text-muted">Bắt đầu từ nhu cầu sử dụng và ngân sách của bạn.</p>
            </div>
            <Link href="/contact" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-bold text-ink transition hover:border-brand hover:text-brand-accessible">Liên hệ MINOVA <ArrowRight size={16}/></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
