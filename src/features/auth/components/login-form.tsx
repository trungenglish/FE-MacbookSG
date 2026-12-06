"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "@/components/context/AuthContext";
import { AuthPanel } from "./auth-panel";
import { loginAPI } from "@/service/api/authApi";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useContext(AuthContext);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const registered = searchParams.get("registered") === "1";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{6,})/;
    if (!passwordPattern.test(password)) {
      setError("Mật khẩu cần ít nhất 6 ký tự, gồm chữ in hoa, số và ký tự đặc biệt.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await loginAPI(phone.trim(), password);
      if (response?.EC !== 0 || !response.access_token) {
        setError(response?.EM || "Thông tin đăng nhập chưa chính xác.");
        return;
      }

      window.localStorage.setItem("access_token", response.access_token);
      setUser({
        isAuthenticated: true,
        user: {
          email: response.user?.email ?? "",
          name: response.user?.name ?? "",
          phone: response.user?.phone ?? phone.trim(),
          city: response.user?.city ?? "",
        },
        appLoading: false,
      });
      router.replace("/");
      router.refresh();
    } catch {
      setError("Không thể kết nối tới máy chủ. Vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthPanel
      title="Chào mừng trở lại"
      description="Đăng nhập để tiếp tục mua sắm và quản lý đơn hàng của bạn."
      footer={<>Chưa có tài khoản? <Link href="/register" className="font-bold text-brand-700 hover:underline">Tạo tài khoản</Link></>}
    >
      {registered && <p role="status" className="mb-5 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Tạo tài khoản thành công. Hãy đăng nhập để tiếp tục.</p>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">Số điện thoại</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Nhập số điện thoại" className="h-12 w-full rounded-md border border-line bg-white px-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-brand focus:ring-2 focus:ring-brand/15" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-ink">Mật khẩu</label>
          <div className="relative">
            <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Nhập mật khẩu" className="h-12 w-full rounded-md border border-line bg-white px-4 pr-12 text-sm outline-none transition placeholder:text-zinc-400 focus:border-brand focus:ring-2 focus:ring-brand/15" />
            <button type="button" aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
        </div>
        {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={isSubmitting} className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-accessible px-5 text-sm font-bold text-white transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-65">
          {isSubmitting && <LoaderCircle size={17} className="animate-spin"/>}
          {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </AuthPanel>
  );
}
