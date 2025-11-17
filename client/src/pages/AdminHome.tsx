import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { EditTermsModal } from "@/components/EditTermsModal";
import { useState } from "react";

export default function AdminHome() {
  const [isEditTermsOpen, setIsEditTermsOpen] = useState(false);

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <img
        className="absolute top-2 left-0 w-full h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
        style={{ imageRendering: '-webkit-optimize-contrast' }}
      />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-32 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-blue-300/40 rounded-lg px-6 py-4 mb-6">
            <h1 className="text-3xl font-light text-white text-center" data-testid="text-admin-title">
              Admin Portal
            </h1>
          </div>

          {/* Admin Action Buttons */}
          <div className="space-y-4">
            <Button
              onClick={() => setIsEditTermsOpen(true)}
              className="w-full bg-white hover:bg-white/90 text-gray-900 text-lg font-normal py-6 rounded-lg shadow-sm border-0"
              data-testid="button-edit-terms"
            >
              Edit Terms of Service
            </Button>

            <Link href="/admin/reports">
              <Button
                className="w-full bg-white hover:bg-white/90 text-gray-900 text-lg font-normal py-6 rounded-lg shadow-sm border-0"
                data-testid="button-user-reports"
              >
                User reports
              </Button>
            </Link>

            <Link href="/admin/quiz">
              <Button
                className="w-full bg-white hover:bg-white/90 text-gray-900 text-lg font-normal py-6 rounded-lg shadow-sm border-0"
                data-testid="button-quiz-contents"
              >
                Quiz Contents
              </Button>
            </Link>

            <Link href="/admin/notify">
              <Button
                className="w-full bg-white hover:bg-white/90 text-gray-900 text-lg font-normal py-6 rounded-lg shadow-sm border-0"
                data-testid="button-notify-update"
              >
                Notify System Update
              </Button>
            </Link>

            <Link href="/admin/ai-filter">
              <Button
                className="w-full bg-white hover:bg-white/90 text-gray-900 text-lg font-normal py-6 rounded-lg shadow-sm border-0"
                data-testid="button-ai-filter"
              >
                AI Question Filter
              </Button>
            </Link>
          </div>
        </div>

        {/* Back Arrow */}
        <Link href="/signin">
          <button
            className="fixed bottom-24 left-6 w-12 h-12 flex items-center justify-center bg-white/50 hover:bg-white/70 rounded-full transition-colors"
            data-testid="button-back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </Link>
      </main>

      <EditTermsModal
        isOpen={isEditTermsOpen}
        onClose={() => setIsEditTermsOpen(false)}
      />

      <BottomNavigation />
    </div>
  );
}
