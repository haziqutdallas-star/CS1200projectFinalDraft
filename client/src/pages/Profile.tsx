import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TermsAndConditionsModal } from "@/components/TermsAndConditionsModal";
import { DeleteAccountModal } from "@/components/DeleteAccountModal";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import { useSession } from "@/hooks/useSession";
import { queryClient } from "@/lib/queryClient";
import { useState, useEffect } from "react";

export default function Profile() {
  const [location, setLocation] = useLocation();
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [notifications, setNotifications] = useState("study alerts only");
  const { data: session, isLoading } = useSession();

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (!isLoading && !session?.user) {
      setLocation("/");
    }
  }, [session, isLoading, setLocation]);

  const handleDeleteAccount = () => {
    // Invalidate session cache and navigate back to sign-in screen
    queryClient.invalidateQueries({ queryKey: ["/api/auth/session"] });
    setIsDeleteModalOpen(false);
    setLocation("/");
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="pt-16 px-4 pb-6 bg-transparent">
        <h1 className="text-2xl font-bold text-gray-900 text-center" data-testid="text-page-title">
          Account Information
        </h1>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-32 overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : session?.user ? (
          <>
            {/* Profile Section */}
            <div className="flex items-start gap-4 mb-6">
              <Avatar className="w-20 h-20" data-testid="avatar-profile">
                <AvatarFallback className="bg-cyan-400 text-white text-2xl font-bold">
                  {session.user.firstName?.[0]}{session.user.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-1" data-testid="text-user-name">
                  {session.user.firstName} {session.user.lastName}
                </h2>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-900" data-testid="text-email">
                    <span className="font-medium">Email:</span> {session.user.email}
                  </p>
                  <p className="text-gray-900" data-testid="text-id">
                    <span className="font-medium">User ID:</span> {session.user.id}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : null}

        {/* Phone Field */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-900 mb-1">
            Phone:
          </label>
          <Input
            placeholder="Enter here"
            className="bg-white/50 border-gray-300"
            data-testid="input-phone"
          />
        </div>

        {/* Notifications Field */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-900 mb-1">
            Notifications:
          </label>
          <Select value={notifications} onValueChange={setNotifications}>
            <SelectTrigger 
              className="bg-white/50 border-gray-300"
              data-testid="select-notifications"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no notifications" data-testid="option-no-notifications">
                No notifications
              </SelectItem>
              <SelectItem value="study alerts only" data-testid="option-study-alerts">
                Study alerts only
              </SelectItem>
              <SelectItem value="all notifications" data-testid="option-all-notifications">
                All notifications
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Spacer to push buttons to bottom */}
        <div className="flex-1"></div>

        {/* Bottom Actions */}
        <div className="mt-auto pt-20">
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-900 mb-2"
            data-testid="button-terms"
            onClick={() => setIsTermsModalOpen(true)}
          >
            Terms and Conditions
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700"
            data-testid="button-delete-account"
            onClick={() => setIsDeleteModalOpen(true)}
          >
            Delete Account
          </Button>
        </div>
      </main>

      <TermsAndConditionsModal 
        isOpen={isTermsModalOpen} 
        onClose={() => setIsTermsModalOpen(false)} 
      />

      <DeleteAccountModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDelete={handleDeleteAccount}
        authProvider={session?.user?.authProvider}
      />

      <BottomNavigation />
    </div>
  );
}
