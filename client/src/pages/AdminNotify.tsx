import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function AdminNotify() {
  const { toast } = useToast();
  const [title, setTitle] = useState("System Changes");
  const [version, setVersion] = useState("Version 1.00.24.1");
  const [updates, setUpdates] = useState([
    "AI Schedule updates can be compared to your original schedule.",
    "Quiz has more questions added",
    "UI has been moved around",
    "Customization for text sizes"
  ]);

  const handleUpdateChange = (index: number, value: string) => {
    const newUpdates = [...updates];
    newUpdates[index] = value;
    setUpdates(newUpdates);
  };

  const handleSendNotification = () => {
    // Save notification data to localStorage
    const notification = {
      title,
      version,
      updates,
      timestamp: Date.now()
    };
    
    // Save to localStorage for the notifications page to display
    const existingNotifications = localStorage.getItem("studyup_system_notifications");
    const notifications = existingNotifications ? JSON.parse(existingNotifications) : [];
    notifications.push(notification);
    localStorage.setItem("studyup_system_notifications", JSON.stringify(notifications));
    
    toast({
      title: "Notification Sent",
      description: "System update notification has been sent to all users.",
    });
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-32 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="bg-blue-300/40 rounded-lg px-6 py-3 mb-4">
            <h1 className="text-2xl font-light text-white text-center" data-testid="text-admin-portal-title">
              Admin Portal
            </h1>
          </div>
          <h2 className="text-xl text-gray-600 text-center font-normal" data-testid="text-notification-sender-title">
            System Notification Sender
          </h2>
        </div>

        {/* Notification Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          {/* Title - Editable */}
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-3xl font-bold text-gray-900 mb-2 border-0 px-0 focus-visible:ring-0 h-auto"
            data-testid="input-title"
          />

          {/* Version - Editable */}
          <Input
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="text-lg font-medium text-gray-900 mb-4 border-0 px-0 focus-visible:ring-0 h-auto"
            data-testid="input-version"
          />

          {/* Update Bullet Points - Editable */}
          <ul className="list-disc list-inside space-y-2 mb-6">
            {updates.map((update, index) => (
              <li key={index} className="text-gray-900">
                <Textarea
                  value={update}
                  onChange={(e) => handleUpdateChange(index, e.target.value)}
                  className="inline-block w-[calc(100%-1.5rem)] align-top border-0 px-0 py-0 focus-visible:ring-0 resize-none min-h-[24px] -ml-1"
                  rows={1}
                  data-testid={`textarea-update-${index}`}
                />
              </li>
            ))}
          </ul>

          {/* Send Notification Button */}
          <div className="flex justify-center pt-8">
            <Button
              onClick={handleSendNotification}
              className="bg-green-300 hover:bg-green-400 text-gray-900 font-semibold px-12 py-6 text-lg rounded-xl border-0 shadow-md"
              data-testid="button-send-notification"
            >
              Send Notification
            </Button>
          </div>
        </div>

        {/* Back Arrow */}
        <Link href="/admin/home">
          <button
            className="fixed bottom-24 left-6 w-12 h-12 flex items-center justify-center bg-white/50 hover:bg-white/70 rounded-full transition-colors"
            data-testid="button-back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </Link>
      </main>

      <BottomNavigation />
    </div>
  );
}
