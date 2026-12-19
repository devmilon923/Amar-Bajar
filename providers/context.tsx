"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import { clearAuthFlag } from "@/lib/query/flags";
import { useLogout, useProfile } from "@/lib/query/axios";
import { AuthContextPayloadType, TUser } from "./types";

const AuthContext = createContext<AuthContextPayloadType | undefined>(
  undefined,
);
export interface IAuthPayload {
  id: string;
  role: IRole;
  name: string;
}
export type IRole = "admin";
export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const logout = useLogout();
  const [queryUser, setQueryUser] = useState<TUser | null>(null);
  const { data: profileData, isLoading } = useProfile();
  let user = queryUser || profileData || null;
  const router = useRouter();
  console.log("AuthContextProvider user:", user);
  useEffect(() => {
    if (profileData) {
      setQueryUser(profileData);
    }
  }, [profileData, isLoading]);

  const handleLogout = async () => {
    await logout.mutateAsync();
    clearAuthFlag();
    setQueryUser(null);
    router.push("/auth/login");
  };

  return (
    <AuthContext.Provider value={{ user, handleLogout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return context;
};
