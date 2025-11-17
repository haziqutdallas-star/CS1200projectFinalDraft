import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  authProvider?: string;
}

export function DeleteAccountModal({ isOpen, onClose, onDelete, authProvider = "local" }: DeleteAccountModalProps) {
  const requiresPassword = authProvider === "local";
  const [password, setPassword] = useState("");
  const [showFinalWarning, setShowFinalWarning] = useState(!requiresPassword);
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  // Reset modal state whenever it opens or authProvider changes
  useEffect(() => {
    if (isOpen) {
      setPassword("");
      setError("");
      setIsVerifying(false);
      setShowFinalWarning(!requiresPassword);
    }
  }, [isOpen, requiresPassword]);

  if (!isOpen) return null;

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    
    setError("");
    setIsVerifying(true);

    try {
      const response = await fetch("/api/auth/verify-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError("Incorrect password");
        setIsVerifying(false);
        return;
      }

      setIsVerifying(false);
      setShowFinalWarning(true);
    } catch (error) {
      console.error("Password verification error:", error);
      setError("An error occurred. Please try again.");
      setIsVerifying(false);
    }
  };

  const handleDelete = async () => {
    setIsVerifying(true);

    try {
      const response = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: requiresPassword ? password : "" }),
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        // For local users, go back to password entry modal and show error
        if (requiresPassword) {
          setShowFinalWarning(false);
          setError("Incorrect password");
        }
        setIsVerifying(false);
        return;
      }

      setIsVerifying(false);
      // Account successfully deleted
      onDelete();
    } catch (error) {
      console.error("Account deletion error:", error);
      if (requiresPassword) {
        setShowFinalWarning(false);
        setError("An error occurred. Please try again.");
      }
      setIsVerifying(false);
    }
  };

  const handleCancel = () => {
    setShowFinalWarning(!requiresPassword);
    setPassword("");
    setError("");
    onClose();
  };

  const handleCloseFirstModal = () => {
    setPassword("");
    setError("");
    onClose();
  };

  // Final Warning Modal (Step 2)
  if (showFinalWarning) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50"
          data-testid="modal-backdrop-final-warning"
        />
        
        {/* Modal Content */}
        <div className="relative bg-white rounded-3xl p-8 mx-6 max-w-sm w-full shadow-xl">
          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 mb-4" data-testid="text-final-warning-title">
            Warning:
          </h2>

          {/* Warning Text */}
          <p className="text-gray-900 mb-6" data-testid="text-final-warning">
            Account deletion is permanent.
          </p>

          {/* Delete Button */}
          <Button
            onClick={handleDelete}
            disabled={isVerifying}
            className="w-full mb-3 bg-gray-100 hover:bg-gray-200 text-red-600 font-semibold border-0"
            data-testid="button-confirm-delete"
          >
            {isVerifying ? "Deleting..." : "Delete"}
          </Button>

          {/* Cancel Button */}
          <Button
            onClick={handleCancel}
            className="w-full bg-gray-100 hover:bg-gray-200 text-blue-600 font-semibold border-0"
            data-testid="button-cancel-delete"
          >
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  // Password Entry Modal (Step 1)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={handleCloseFirstModal}
        data-testid="modal-backdrop-delete-account"
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl p-8 mx-6 max-w-sm w-full shadow-xl">
        {/* Close Button */}
        <button
          onClick={handleCloseFirstModal}
          className="absolute top-6 right-6 text-gray-600 hover:text-gray-900"
          data-testid="button-close-delete-modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center" data-testid="text-modal-title">
          Are You Sure?
        </h2>

        {/* Warning Text */}
        <p className="text-gray-700 mb-4 text-center" data-testid="text-warning">
          Deleting your account is a permanent action. Your data will be irretrievable.
        </p>

        {/* Instructions */}
        <p className="text-gray-700 mb-6 text-center" data-testid="text-instructions">
          To delete your account please enter your password below:
        </p>

        {/* Password Input */}
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <Input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`text-center border-b-2 border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-gray-900 ${
                error ? "mb-2" : ""
              }`}
              data-testid="input-delete-password"
            />
            {error && (
              <p className="text-red-600 text-sm text-center mt-2" data-testid="text-password-error">
                {error}
              </p>
            )}
          </div>
          
          {/* Continue Button */}
          <Button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold border-0"
            data-testid="button-continue-delete"
          >
            {isVerifying ? "Verifying..." : "Continue"}
          </Button>
        </form>
      </div>
    </div>
  );
}
