import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Đăng nhập tài khoản MINOVA.",
};

export default function LoginPage() {
  return <Suspense fallback={<div className="min-h-[60vh]"/>}><LoginForm /></Suspense>;
}
