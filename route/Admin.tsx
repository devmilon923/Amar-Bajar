"use client";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/context";
import PageLoader from "@/components/ui/PageLoader";
export default function Admin({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin") {
        router.push("/unauthorized");
      }
    }
  }, [isLoading, user, router]);

  if (isLoading) return <PageLoader />;

  if (user?.role === "admin") {
    return <>{children}</>;
  }

  return null;
}
