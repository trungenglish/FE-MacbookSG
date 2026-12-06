import { CreditCard, Headset, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";

const benefits = [
  { icon: ShieldCheck, title: "Hàng chính hãng", detail: "100%" },
  { icon: RefreshCw, title: "Đổi trả trong", detail: "7 ngày" },
  { icon: CreditCard, title: "Trả góp", detail: "0% lãi suất" },
  { icon: Truck, title: "Giao hàng", detail: "Nhanh chóng" },
  { icon: Headset, title: "Tư vấn tận tâm", detail: "24/7" }
];

export function TrustSection() {
  return (
    <section className="py-5 sm:py-7">
      <Container>
        <div className="grid grid-cols-2 gap-4 rounded-lg bg-white px-4 py-5 sm:grid-cols-3 lg:grid-cols-5 lg:px-6">
          {benefits.map(({ icon: Icon, title, detail }, index) => (
            <div key={title} className={`flex items-center justify-center gap-3 ${index > 0 ? "lg:border-l lg:border-line" : ""}`}>
              <Icon size={27} strokeWidth={1.8} className="shrink-0 text-brand"/>
              <div className="text-xs font-semibold leading-5 text-ink"><p>{title}</p><p>{detail}</p></div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
