"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { AuthContext } from "@/components/context/AuthContext";
import { Container } from "@/components/ui/container";

export default function AccountPage() {
  const router = useRouter();
  const { user, setUser } = useContext(AuthContext);

  useEffect(() => {
    if (!user.appLoading && !user.isAuthenticated) router.replace("/login");
  }, [user.appLoading, user.isAuthenticated, router]);

  function handleLogout() {
    window.localStorage.removeItem("access_token");
    window.localStorage.removeItem("user");
    setUser({
      isAuthenticated: false,
      user: { email: "", name: "", phone: "", city: "" },
      appLoading: false,
    });
    router.replace("/");
    router.refresh();
  }

  if (user.appLoading || !user.isAuthenticated) {
    return <div className="min-h-[55vh]" aria-label="Đang tải tài khoản" />;
  }

  return (
    <section className="section-space">
      <Container>
        <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-line bg-white shadow-soft">
          <div className="bg-ink px-6 py-8 text-white sm:px-9">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-white/10"><UserRound size={23}/></div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-300">Tài khoản MINOVA</p>
            <h1 className="mt-2 font-display text-2xl font-bold">{user.user.name || "Khách hàng MINOVA"}</h1>
            <p className="mt-1 text-sm text-zinc-300">{user.user.phone}</p>
          </div>
          <div className="space-y-5 p-6 sm:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Thông tin tài khoản</p>
              <dl className="mt-4 divide-y divide-line">
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-muted">Họ và tên</dt><dd className="text-right font-semibold">{user.user.name || "Chưa cập nhật"}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-muted">Số điện thoại</dt><dd className="text-right font-semibold">{user.user.phone || "Chưa cập nhật"}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-muted">Email</dt><dd className="text-right font-semibold">{user.user.email || "Chưa cập nhật"}</dd></div>
              </dl>
            </div>
            <button type="button" onClick={handleLogout} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-ink transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"><LogOut size={17}/> Đăng xuất</button>
          </div>
        </div>
      </Container>
    </section>
  );
}
