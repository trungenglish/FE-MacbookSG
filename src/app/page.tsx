import { ArrowRight, BadgeCheck, Headphones, PackageCheck, ShieldCheck, Sparkles, Truck } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const categories = [
  { name: "MacBook", detail: "Hiệu năng cho mọi ý tưởng", code: "MB", style: "from-zinc-200 to-zinc-50" },
  { name: "iPhone", detail: "Kết nối theo cách của bạn", code: "IP", style: "from-orange-100 to-amber-50" },
  { name: "iPad", detail: "Không gian sáng tạo linh hoạt", code: "PD", style: "from-slate-200 to-slate-50" },
  { name: "Phụ kiện", detail: "Hoàn thiện trải nghiệm", code: "AC", style: "from-stone-200 to-stone-50" }
];
const benefits = [
  { icon: BadgeCheck, title: "Sản phẩm rõ nguồn gốc", copy: "Thông tin và tình trạng sản phẩm minh bạch." },
  { icon: Truck, title: "Giao hàng thuận tiện", copy: "Quy trình giao nhận rõ ràng, dễ theo dõi." },
  { icon: Headphones, title: "Tư vấn đúng nhu cầu", copy: "Chọn cấu hình phù hợp, tránh mua dư." }
];

export default function HomePage() {
  return <>
    <div className="border-b border-line bg-white py-2 text-center text-xs font-medium text-muted sm:text-sm">Tư vấn chọn thiết bị theo nhu cầu và ngân sách <span className="mx-2 text-brand-500">·</span><Link href="/products" className="font-bold text-brand-700 underline underline-offset-4">Khám phá danh mục</Link></div>
    <section className="overflow-hidden bg-ink text-white">
      <Container className="grid min-h-[590px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="max-w-2xl">
          <Badge tone="orange"><Sparkles size={13}/> MacbookSG · Tech lifestyle</Badge>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.22em] text-white/45">Chọn đúng công nghệ cho nhu cầu của bạn</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.06] tracking-[-.055em] sm:text-6xl lg:text-7xl">Nâng cấp công nghệ.<span className="block text-[#ff8a50]">Nâng tầm mỗi ngày.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">So sánh các dòng MacBook, iPhone, iPad và phụ kiện trong một trải nghiệm rõ ràng. Bắt đầu từ nhu cầu, cân nhắc cấu hình và chọn thiết bị phù hợp với ngân sách.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Button href="/products" size="lg">Khám phá sản phẩm <ArrowRight size={17}/></Button><Button href="/contact" variant="outline-dark" size="lg">Tư vấn chọn máy</Button></div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/55"><span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-brand-300"/> Tư vấn minh bạch</span><span className="inline-flex items-center gap-2"><PackageCheck size={16} className="text-brand-300"/> Hỗ trợ sau mua</span></div>
        </div>
        <div className="relative mx-auto flex h-[350px] w-full max-w-[550px] items-center justify-center sm:h-[430px]">
          <div className="absolute h-[330px] w-[330px] rounded-full bg-brand-500/20 blur-3xl sm:h-[420px] sm:w-[420px]"/>
          <div className="relative w-[90%] max-w-[490px] -rotate-[6deg] rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#484d55] via-[#22262d] to-[#101216] p-3 shadow-[0_40px_100px_rgba(0,0,0,.5)]">
            <div className="aspect-[1.48] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[radial-gradient(circle_at_70%_30%,rgba(243,107,43,.55),transparent_32%),linear-gradient(135deg,#353a42,#15171b_65%)]">
              <div className="flex h-full flex-col justify-between p-7 sm:p-10"><span className="text-[10px] font-bold tracking-[.24em] text-white/45">MACBOOKSG / SELECTED TECH</span><div><p className="text-4xl font-semibold tracking-[-.06em] sm:text-6xl">Find your</p><p className="text-4xl font-semibold tracking-[-.06em] text-[#ff8a50] sm:text-6xl">next move.</p></div><div className="flex justify-between text-[10px] uppercase tracking-[.2em] text-white/40"><span>Technology for your day</span><span>01 — 04</span></div></div>
            </div><div className="mx-auto mt-2 h-2 w-1/3 rounded-full bg-white/15"/>
          </div>
          <div className="absolute bottom-[4%] right-0 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-xl"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/45">Your next upgrade</p><p className="mt-1 text-sm font-semibold">Starts right here.</p></div>
        </div>
      </Container>
    </section>
    <section className="border-b border-line bg-white py-5"><Container className="grid gap-3 text-sm sm:grid-cols-3"><div><p className="font-bold">Thông tin minh bạch</p><p className="mt-1 text-muted">Thông số, tình trạng và chính sách rõ ràng.</p></div><div><p className="font-bold">So sánh dễ dàng</p><p className="mt-1 text-muted">Cân nhắc cấu hình theo nhu cầu thực tế.</p></div><div><p className="font-bold">Hỗ trợ tận tâm</p><p className="mt-1 text-muted">Đồng hành trước và sau khi mua hàng.</p></div></Container></section>
    <section className="section-space"><Container>
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Danh mục sản phẩm</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Tìm thiết bị tiếp theo.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">Khám phá những dòng sản phẩm công nghệ được quan tâm tại MacbookSG.</p></div><Link href="/products" className="focus-ring inline-flex items-center gap-2 text-sm font-bold text-brand-700">Tất cả sản phẩm <ArrowRight size={16}/></Link></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map((item, i) => <Link key={item.name} href="/products" className="focus-ring group overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft"><div className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${item.style}`}><div className="absolute inset-0 opacity-30 [background-image:radial-gradient(#777_.7px,transparent_.7px)] [background-size:16px_16px]"/><span className="relative text-6xl font-black tracking-[-.09em] text-ink/75 transition group-hover:scale-110">{item.code}</span><span className="absolute bottom-4 right-4 text-xs font-bold text-ink/40">0{i+1}</span></div><div className="p-5"><h3 className="text-lg font-bold">{item.name}</h3><p className="mt-1 text-sm text-muted">{item.detail}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700">Khám phá <ArrowRight size={15}/></span></div></Link>)}</div>
    </Container></section>
    <section className="bg-[#eeeee9] py-16 sm:py-20"><Container><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="eyebrow">Lý do chọn MacbookSG</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Mua đúng món, an tâm sử dụng.</h2></div><div className="grid gap-7 sm:grid-cols-3">{benefits.map(({icon: Icon,title,copy})=><div key={title}><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-sm"><Icon size={20}/></div><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{copy}</p></div>)}</div></div></Container></section>
    <section className="section-space"><Container><div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-500 px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12"><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-white/70">Bạn cần hỗ trợ lựa chọn?</p><h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-.04em]">Để MacbookSG giúp bạn tìm đúng thiết bị.</h2></div><Button href="/contact" variant="secondary" size="lg">Liên hệ tư vấn <ArrowRight size={17}/></Button></div></Container></section>
  </>;
}
