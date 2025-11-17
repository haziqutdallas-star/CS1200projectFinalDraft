import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";
import type { User } from "@shared/schema";

export function useSession() {
  return useQuery<{ success: boolean; user: Omit<User, 'password'> | null }>({
    queryKey: ["/api/auth/session"],
    retry: false,
    staleTime: Infinity,
  });
}

export function useRequireAuth() {
  const [, setLocation] = useLocation();
  const { data, isLoading } = useSession();

  useEffect(() => {
    if (!isLoading && !data?.user) {
      setLocation("/");
    }
  }, [isLoading, data?.user, setLocation]);

  return { user: data?.user, isLoading };
}
