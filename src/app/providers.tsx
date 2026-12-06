"use client";

import type { ReactNode } from "react";
import { AuthWrapper } from "@/components/context/AuthContext";
import { CartProvider } from "@/components/context/CartContext";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthWrapper>
      <CartProvider>{children}</CartProvider>
    </AuthWrapper>
  );
}
