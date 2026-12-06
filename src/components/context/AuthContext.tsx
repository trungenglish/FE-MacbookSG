"use client";

import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export interface AuthUserProfile {
  email: string;
  name: string;
  phone: string;
  city: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUserProfile;
  appLoading: boolean;
}

interface AuthContextValue {
  user: AuthState;
  setUser: Dispatch<SetStateAction<AuthState>>;
}

const defaultAuthState: AuthState = {
  isAuthenticated: false,
  user: { email: "", name: "", phone: "", city: "" },
  appLoading: true,
};

export const AuthContext = createContext<AuthContextValue>({
  user: defaultAuthState,
  setUser: () => undefined,
});

interface AuthWrapperProps {
  children: ReactNode;
}

export const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const [user, setUser] = useState<AuthState>(defaultAuthState);

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem("user");
      if (savedUser) {
        const parsed = JSON.parse(savedUser) as Partial<AuthState>;
        if (parsed.isAuthenticated && parsed.user) {
          setUser({
            ...defaultAuthState,
            ...parsed,
            user: { ...defaultAuthState.user, ...parsed.user },
            appLoading: false,
          });
          return;
        }
      }
    } catch {
      window.localStorage.removeItem("user");
    }
    setUser((current) => ({ ...current, appLoading: false }));
  }, []);

  useEffect(() => {
    if (!user.appLoading) {
      window.localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
