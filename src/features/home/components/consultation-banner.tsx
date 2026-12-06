import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function ConsultationBanner() {
  return (
    <section className="py-5">
      <Container>
        <div className="relative isolate overflow-hidden rounded-xl bg-ink px-6 py-8 text-white sm:px-8 lg:px-10">
          <div className="absolute inset-y-0 right-0 -z-10 w-[60%] bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,90,0,.28),transparent_60%),linear-gradient(100deg,transparent,#27211F)]"/>
          <div className="grid items-center gap-6 lg:grid-cols-[.9fr_1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Tư vấn chọn laptop</p>
              <h2 className="mt-2 max-w-sm font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Chọn đúng laptop,<br/>cho mọi hành trình.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/75">Học tập, làm việc hay sáng tạo? MINOVA giúp bạn tìm thiết bị phù hợp với nhu cầu.</p>
            <Link href="/contact" className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand px-5 text-sm font-semibold text-white transition hover:bg-brand">Khám phá ngay <ArrowRight size={16}/></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
