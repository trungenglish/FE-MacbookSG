"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { AuthPanel } from "./auth-panel";
import { registerAPI } from "@/service/api/authApi";

export function RegisterForm() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{6,})/;
    if (!passwordPattern.test(password)) {
      setError("Mật khẩu cần ít nhất 6 ký tự, gồm chữ in hoa, số và ký tự đặc biệt.");
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setError("Vui lòng nhập đầy đủ họ và tên.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await registerAPI(`${firstName.trim()} ${lastName.trim()}`, phone.trim(), password);
      if (response?.EC !== 0) {
        setError(response?.EM || "Không thể tạo tài khoản. Vui lòng kiểm tra thông tin.");
        return;
      }
      router.replace("/login?registered=1");
    } catch {
      setError("Không thể kết nối tới máy chủ. Vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthPanel
      title="Tạo tài khoản"
      description="Đăng ký MINOVA để theo dõi đơn hàng và có trải nghiệm mua sắm thuận tiện hơn."
      footer={<>Đã có tài khoản? <Link href="/login" className="font-bold text-brand-700 hover:underline">Đăng nhập</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-ink">Họ</label>
            <input id="firstName" autoComplete="family-name" required value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Nguyễn Văn" className="h-12 w-full rounded-md border border-line px-4 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"/>
          </div>
          <div>
            <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-ink">Tên</label>
            <input id="lastName" autoComplete="given-name" required value={lastName} onChange={(event) => setLastName(event.target.value)} placeholder="An" className="h-12 w-full rounded-md border border-line px-4 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"/>
          </div>
        </div>
        <div>
          <label htmlFor="registerPhone" className="mb-2 block text-sm font-semibold text-ink">Số điện thoại</label>
          <input id="registerPhone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Nhập số điện thoại" className="h-12 w-full rounded-md border border-line px-4 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"/>
        </div>
        <div>
          <label htmlFor="registerPassword" className="mb-2 block text-sm font-semibold text-ink">Mật khẩu</label>
          <div className="relative">
            <input id="registerPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tối thiểu 6 ký tự, có chữ hoa, số và ký tự đặc biệt" className="h-12 w-full rounded-md border border-line px-4 pr-12 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"/>
            <button type="button" aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
        </div>
        {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={isSubmitting} className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-accessible px-5 text-sm font-bold text-white transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-65">
          {isSubmitting && <LoaderCircle size={17} className="animate-spin"/>}
          {isSubmitting ? "Đang tạo tài khoản..." : "Tạo tài khoản"}
        </button>
      </form>
    </AuthPanel>
  );
}
