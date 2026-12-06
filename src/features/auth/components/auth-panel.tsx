import type { ReactNode } from "react";
import Link from "next/link";

interface AuthPanelProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthPanel({ title, description, children, footer }: AuthPanelProps) {
  return (
    <main className="flex min-h-[calc(100vh-180px)] items-center justify-center px-4 py-12 sm:py-16">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-xl border border-line bg-white shadow-soft md:grid-cols-[.9fr_1.1fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-white md:flex">
          <Link href="/" className="font-display text-2xl font-extrabold tracking-[-.07em]">
            MINOV<span className="text-brand">A</span>
          </Link>
          <div className="relative z-10 py-12">
            <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-orange-300">Technology for What's Next</p>
            <h2 className="max-w-sm font-display text-4xl font-bold leading-tight tracking-tight">Chọn công nghệ phù hợp. Mở ra trải nghiệm mới.</h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-300">Khám phá laptop và phụ kiện công nghệ được tuyển chọn cho công việc, học tập và sáng tạo.</p>
          </div>
          <p className="text-xs text-zinc-400">MINOVA · Your technology companion</p>
          <div aria-hidden="true" className="absolute -bottom-24 -right-20 size-80 rounded-full border-[48px] border-white/[.04]" />
          <div aria-hidden="true" className="absolute -bottom-8 -right-8 size-48 rounded-full bg-brand/20 blur-3xl" />
        </aside>
        <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <div className="mb-8 md:hidden">
            <Link href="/" className="font-display text-2xl font-extrabold tracking-[-.07em]">MINOV<span className="text-brand">A</span></Link>
          </div>
          <div className="mb-8">
            <p className="eyebrow mb-3">Tài khoản MINOVA</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </div>
          {children}
          <div className="mt-8 border-t border-line pt-6 text-center text-sm text-muted">{footer}</div>
        </div>
      </section>
    </main>
  );
}
