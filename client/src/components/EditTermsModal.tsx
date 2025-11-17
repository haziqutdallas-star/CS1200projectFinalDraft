import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

interface EditTermsModalProps {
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

The only aspect of your profile visible to other users are your posts and username. We do not share your email nor phone number.

This app only uses your data to contact you about account information and send you emails notifying you about study plans by other users that may interest you.`,
  notifications: `You are in control of your notifications as can be seen in your profile settings. You are able to disable notifications sent to your email as well.`,
  aiUsagePolicy: `Our app has strict rules against inappropriate usage of AI when entering answers in text boxes for our quizzes. Depending on the severity of your infraction, our AI may give you a warning or you may be reported to an admin.`
};

export function EditTermsModal({ isOpen, onClose }: EditTermsModalProps) {
  const [privacy, setPrivacy] = useState(DEFAULT_TERMS.privacy);
  const [notifications, setNotifications] = useState(DEFAULT_TERMS.notifications);
  const [aiUsagePolicy, setAiUsagePolicy] = useState(DEFAULT_TERMS.aiUsagePolicy);

  useEffect(() => {
    if (isOpen) {
      // Load saved terms from localStorage
      const savedTerms = localStorage.getItem("studyup_custom_terms");
      if (savedTerms) {
        const terms: TermsContent = JSON.parse(savedTerms);
        setPrivacy(terms.privacy);
        setNotifications(terms.notifications);
        setAiUsagePolicy(terms.aiUsagePolicy);
      }
    }
  }, [isOpen]);

  const handleSave = () => {
    const terms: TermsContent = {
      privacy,
      notifications,
      aiUsagePolicy
    };
    localStorage.setItem("studyup_custom_terms", JSON.stringify(terms));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        data-testid="modal-backdrop-edit-terms"
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-md shadow-xl">
        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center" data-testid="text-edit-terms-title">
          Terms And Conditions
        </h2>

        <ScrollArea className="h-[500px] pr-4">
          {/* Privacy Section */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="text-section-privacy">
              Privacy
            </h3>
            <Textarea
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value)}
              className="min-h-[150px] text-sm"
              data-testid="textarea-privacy"
            />
          </div>

          {/* Notifications Section */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="text-section-notifications">
              Notifications
            </h3>
            <Textarea
              value={notifications}
              onChange={(e) => setNotifications(e.target.value)}
              className="min-h-[100px] text-sm"
              data-testid="textarea-notifications"
            />
          </div>

          {/* AI Usage Policy Section */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="text-section-ai-policy">
              AI Usage Policy
            </h3>
            <Textarea
              value={aiUsagePolicy}
              onChange={(e) => setAiUsagePolicy(e.target.value)}
              className="min-h-[120px] text-sm"
              data-testid="textarea-ai-policy"
            />
          </div>
        </ScrollArea>

        {/* Done Button */}
        <Button
          onClick={handleSave}
          className="w-full mt-4 bg-green-400 hover:bg-green-500 text-white font-semibold py-6 text-lg rounded-xl border-0"
          data-testid="button-save-terms"
        >
          Done
        </Button>
      </div>
    </div>
  );
}
