import { Button } from "@/components/ui/button";
import { useLocation, Link } from "wouter";
import { Home, Bell, Calendar, MessageCircle, Globe, User } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useRequireAuth } from "@/lib/auth";
import { BottomNavigation } from "@/components/BottomNavigation";

export const Homepage = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user, isLoading } = useRequireAuth();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/auth/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/session"] });
      toast({
        title: "Logged out",
        description: "You have been logged out successfully",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Logout failed",
        description: "An error occurred while logging out",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-[#8fb9ff] text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-[#8fb9ff] text-lg">Redirecting...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 flex flex-col overflow-x-hidden relative">
      <div className="w-full h-11 flex items-center justify-center bg-white/30 backdrop-blur-sm">
        <img
          className="h-full w-full max-w-md object-contain"
          alt="Status bar"
          src="/figmaAssets/status-bar.svg"
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-start px-6 py-6 max-w-md mx-auto w-full overflow-y-auto pb-24">
        <div className="w-full bg-gradient-to-br from-blue-300 to-blue-400 opacity-90 rounded-lg p-6 mb-6 shadow-md">
          <h1 className="text-white text-xl font-bold text-center mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-white text-sm text-center">
            You've almost hit your goal for the week. Keep going! 🎉
          </p>
        </div>

        <Link href="/quiz" className="w-full mb-4">
          <Button 
            className="w-full h-24 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 active:from-purple-300 active:to-pink-300 rounded-3xl shadow-lg transition-all"
            data-testid="button-take-quiz"
          >
            <span className="font-inter font-bold text-white text-3xl drop-shadow-md">
              Take Quiz
            </span>
          </Button>
        </Link>

        <div className="w-full space-y-3">
          <div 
            onClick={() => setLocation("/quiz-results")}
            className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" 
            data-testid="card-learning-quiz"
          >
            <h3 className="text-black text-[15px] font-bold mb-1">
              Results of Learning Style Quiz
            </h3>
            <p className="text-[#828282] text-[13px]">
              View the results of your quiz again, or retake it.
            </p>
          </div>

          <div 
            onClick={() => setLocation("/community")}
            className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" 
            data-testid="card-community-qa"
          >
            <h3 className="text-black text-[15px] font-bold mb-1">
              Community Q&A
            </h3>
            <p className="text-[#828282] text-[13px]">
              View other users questions-- down vote and up vote them
            </p>
          </div>

          <div 
            onClick={() => setLocation("/study-plan")}
            className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" 
            data-testid="card-study-plan"
          >
            <h3 className="text-black text-[15px] font-bold mb-1">
              Study Plan
            </h3>
            <p className="text-[#828282] text-[13px]">
              Personalized study plan based on deadlines and input to AI
            </p>
          </div>

          <div 
            onClick={() => setLocation("/calendar")}
            className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" 
            data-testid="card-study-calendar"
          >
            <h3 className="text-black text-[15px] font-bold mb-1">
              Study Calendar
            </h3>
            <p className="text-[#828282] text-[13px]">
              Track your goals, deadlines, and study sessions
            </p>
          </div>

          <div 
            onClick={() => setLocation("/chat")}
            className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" 
            data-testid="card-ask-ai"
          >
            <h3 className="text-black text-[15px] font-bold mb-1">
              Ask AI
            </h3>
            <p className="text-[#828282] text-[13px]">
              Ask AI questions and get instant answers
            </p>
          </div>

          <button
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            data-testid="button-logout"
            className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-lg p-4 text-center font-medium transition-all mt-6"
          >
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>

      <BottomNavigation />
    </main>
  );
};
