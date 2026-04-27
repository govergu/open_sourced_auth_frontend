"use client";

import { getMe, logoutUser } from "@/lib/auth.api";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin" | "superadmin";
  avatar?: string;
  verified: boolean;
  reputation: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      if (
        window.location.pathname === "/" ||
        window.location.pathname === "/login" ||
        window.location.pathname === "/register" ||
        window.location.pathname === "/verify-email" ||
        window.location.pathname.startsWith("/reset-password") ||
        window.location.pathname.startsWith("/forgot-password")
      ) {
        setIsLoading(false);
        return;
      }
      try {
        // const res = await fetch(
        //   `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/me`,
        // );

        const res = await getMe();

        if (res.status >= 200 && res.status < 300) {
          const data = res.data.data;
          setUser(data);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    router.push("/dashboard");
  };

  const logout = async () => {
    try {
      // 2. Call your Express logout route to clear httpOnly cookies
      await logoutUser();
      //   await api.get("/auth/logout");
      //   await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/logout`, {
      //     method: "GET",
      //   });
      setUser(null);
      router.push("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
