import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

interface SessionResponse {
  success: boolean;
  user: User | null;
}

export function useSession() {
  return useQuery<SessionResponse>({
    queryKey: ["/api/auth/session"],
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
  });
}
