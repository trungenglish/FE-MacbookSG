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

interface AuthWrapperProps {
  children: ReactNode;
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

export const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const [user, setUser] = useState<AuthState>(defaultAuthState);

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem("user");
      if (savedUser) {
        const parsed: unknown = JSON.parse(savedUser);
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "isAuthenticated" in parsed &&
          "user" in parsed &&
          parsed.isAuthenticated === true &&
          typeof parsed.user === "object" &&
          parsed.user !== null
        ) {
          const profile = parsed.user as Partial<AuthUserProfile>;
          setUser({
            isAuthenticated: true,
            user: {
              email: profile.email ?? "",
              name: profile.name ?? "",
              phone: profile.phone ?? "",
              city: profile.city ?? "",
            },
            appLoading: false,
          });
          return;
        }
      }
    } catch {
      window.localStorage.removeItem("user");
    }
    setUser({ ...defaultAuthState, appLoading: false });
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
