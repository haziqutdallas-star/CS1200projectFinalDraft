import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export interface GoogleAccount {
  email: string;
  name: string;
  avatar?: string;
}

interface GoogleAccountPickerProps {
  open: boolean;
  onClose: () => void;
  onSelectAccount: (account: GoogleAccount) => void;
}

export const GoogleAccountPicker = ({ open, onClose, onSelectAccount }: GoogleAccountPickerProps) => {
  const { data, isLoading, isError } = useQuery<{ success: boolean; users: User[] }>({
    queryKey: ["/api/users"],
    enabled: open,
  });

  const users = data?.users || [];
  // Show all users in demo mode (backend accepts both local and google-demo in development)
  const googleUsers = users.map(user => ({
    email: user.email,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
    avatar: undefined,
  }));

  const handleSelect = (account: GoogleAccount) => {
    onSelectAccount(account);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[340px] w-full" data-testid="google-account-picker">
        <DialogHeader>
          <DialogTitle className="text-center">Choose an account</DialogTitle>
          <p className="text-sm text-center text-muted-foreground mt-2">
            to continue to StudyUp
          </p>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-4">
          {isLoading ? (
            <div className="text-center text-sm text-muted-foreground py-4">
              Loading accounts...
            </div>
          ) : isError ? (
            <div className="text-center text-sm text-destructive py-4">
              Failed to load accounts. Please try again.
            </div>
          ) : googleUsers.length === 0 ? (
            <div className="text-center text-sm text-muted-foreground py-4">
              No accounts available. Please register first.
            </div>
          ) : (
            googleUsers.map((account) => (
              <button
                key={account.email}
                onClick={() => handleSelect(account)}
                data-testid={`google-account-${account.email}`}
                className="flex items-center gap-3 p-3 rounded-lg hover-elevate active-elevate-2 border border-border transition-all text-left w-full"
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={account.avatar} alt={account.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {account.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-medium text-sm truncate">{account.name}</span>
                  <span className="text-xs text-muted-foreground truncate">{account.email}</span>
                </div>
              </button>
            ))
          )}
        </div>
        <div className="mt-4 text-center">
          <button
            onClick={onClose}
            data-testid="google-picker-cancel"
            className="text-sm text-primary hover:underline"
          >
            Cancel
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
