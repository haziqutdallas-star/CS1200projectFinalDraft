import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface TermsAndConditionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TermsContent {
  privacy: string;
  notifications: string;
  aiUsagePolicy: string;
}

const DEFAULT_TERMS: TermsContent = {
  privacy: `Your data is only used for the purpose of contacting you. Your data is not sold to any 3rd parties.

The only aspects of your profile visible to other users are your posts and username. We do not share your email or phone number.

This app only uses your data to contact you about account information and send you information about notifying you about study plans by other users that may interest you.`,
  notifications: `You are in control of your notifications as you can turn them off in your account settings. You are able to disable notifications sent to you email as well.`,
  aiUsagePolicy: `Our app has strict rules against inappropriate usage of AI when entering answers in text boxes for our quizzes. Depending on the severity of the infraction, our AI may give you a warning or you may be banned.`
};

export function TermsAndConditionsModal({ isOpen, onClose }: TermsAndConditionsModalProps) {
  const [terms, setTerms] = useState<TermsContent>(DEFAULT_TERMS);

  useEffect(() => {
    // Load custom terms from localStorage if they exist
    const savedTerms = localStorage.getItem("studyup_custom_terms");
    if (savedTerms) {
      setTerms(JSON.parse(savedTerms));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      onClick={onClose}
      data-testid="modal-overlay-terms"
    >
      <div 
        className="bg-white rounded-2xl w-full max-w-sm max-h-[80vh] overflow-y-auto shadow-xl relative"
        onClick={(e) => e.stopPropagation()}
        data-testid="modal-content-terms"
      >
        <div className="sticky top-0 bg-white p-6 pb-4 flex items-center justify-between border-b">
          <h2 className="text-xl font-bold text-gray-900" data-testid="text-modal-title">
            Terms And Conditions
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
            data-testid="button-close-modal"
          >
            <X className="h-5 w-5 text-gray-900" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <section data-testid="section-privacy">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Privacy</h3>
            <div className="text-sm text-gray-700 whitespace-pre-line">
              {terms.privacy}
            </div>
          </section>

          <section data-testid="section-notifications">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Notifications</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line">
              {terms.notifications}
            </p>
          </section>

          <section data-testid="section-ai-policy">
            <h3 className="text-lg font-bold text-gray-900 mb-2">AI Usage Policy</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line">
              {terms.aiUsagePolicy}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
