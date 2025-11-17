import { ArrowLeft, Star } from "lucide-react";
import { Link } from "wouter";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

const quizQuestions = [
  {
    id: 1,
    question: "About how often does your mind wander away from the task at hand?",
  },
  {
    id: 2,
    question: "How do you prefer to learn new information?",
  },
  {
    id: 3,
    question: "What environment helps you focus best?",
  },
];

export default function AdminQuiz() {
  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-32 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="bg-blue-300/40 rounded-lg px-6 py-3 mb-2">
            <h1 className="text-2xl font-light text-white text-center" data-testid="text-admin-portal-title">
              Admin Portal
            </h1>
          </div>
        </div>

        {/* Quiz Contents Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="mb-4">
            <p className="text-gray-500 text-sm" data-testid="text-admin-portal-label">
              Admin Portal
            </p>
            <h2 className="text-xl font-semibold text-gray-900" data-testid="text-quiz-contents-title">
              Quiz Contents
            </h2>
          </div>

          <div className="space-y-4">
            {quizQuestions.map((item, index) => (
              <Link key={item.id} href={`/admin/quiz/${item.id}`}>
                <div 
                  className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0 cursor-pointer hover:bg-gray-50 transition-colors rounded-lg px-2 -mx-2"
                  data-testid={`quiz-item-${item.id}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <Star className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" data-testid={`icon-star-${item.id}`} />
                      <div className="flex-1">
                        <p className="text-gray-900 font-medium text-base" data-testid={`text-question-${item.id}`}>
                          {item.question}
                        </p>
                        <p className="text-gray-500 text-sm mt-1" data-testid={`text-subtitle-${item.id}`}>
                          Check Question Contents
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className="text-gray-900 text-sm" data-testid={`icon-up-${item.id}`}>⇧</span>
                      <span className="text-gray-900 text-sm" data-testid={`icon-down-${item.id}`}>A</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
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
