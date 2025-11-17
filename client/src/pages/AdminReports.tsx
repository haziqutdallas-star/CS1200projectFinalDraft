import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import { useState } from "react";

interface Report {
  id: number;
  username: string;
  infraction: string;
  status: "pending" | "banned" | "suspended" | "no-action";
}

const MOCK_REPORTS: Report[] = [
  {
    id: 1,
    username: "Bradley183",
    infraction: "Your study guide sucks. Delete your account",
    status: "pending"
  },
  {
    id: 2,
    username: "aprd90_",
    infraction: "Who's going to win the next election?",
    status: "pending"
  }
];

export default function AdminReports() {
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);

  const handleAction = (reportId: number, action: "banned" | "suspended" | "no-action") => {
    setReports(prev => prev.map(report => 
      report.id === reportId ? { ...report, status: action } : report
    ));
  };

  const getStatusMessage = (status: Report["status"]) => {
    switch (status) {
      case "banned":
        return "User has been banned";
      case "suspended":
        return "User has been suspended";
      case "no-action":
        return "No action taken";
      default:
        return null;
    }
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
          <h2 className="text-xl text-gray-700 text-center font-normal mb-6" data-testid="text-user-reports-title">
            User reports
          </h2>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
              data-testid={`report-card-${report.id}`}
            >
              <div className="mb-4">
                <p className="text-gray-900 text-sm mb-1" data-testid={`text-username-${report.id}`}>
                  User: {report.username}
                </p>
                <p className="text-gray-900 text-sm" data-testid={`text-infraction-${report.id}`}>
                  Infraction: "{report.infraction}"
                </p>
              </div>

              {report.status === "pending" ? (
                <div className="flex gap-2 justify-center">
                  <Button
                    onClick={() => handleAction(report.id, "banned")}
                    className="bg-red-300 hover:bg-red-400 text-black font-semibold px-6 py-2 rounded-lg border-0"
                    data-testid={`button-ban-${report.id}`}
                  >
                    Ban
                  </Button>
                  <Button
                    onClick={() => handleAction(report.id, "suspended")}
                    className="bg-yellow-300 hover:bg-yellow-400 text-black font-semibold px-6 py-2 rounded-lg border-0"
                    data-testid={`button-suspend-${report.id}`}
                  >
                    Suspend
                  </Button>
                  <Button
                    onClick={() => handleAction(report.id, "no-action")}
                    className="bg-green-300 hover:bg-green-400 text-black font-semibold px-4 py-2 rounded-lg border-0 whitespace-nowrap"
                    data-testid={`button-no-action-${report.id}`}
                  >
                    No action
                  </Button>
                </div>
              ) : (
                <div className="text-center py-2">
                  <p className="text-gray-700 font-medium" data-testid={`text-status-${report.id}`}>
                    {getStatusMessage(report.status)}
                  </p>
                </div>
              )}
            </div>
          ))}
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
