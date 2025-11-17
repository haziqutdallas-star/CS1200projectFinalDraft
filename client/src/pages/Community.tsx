import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ThumbsUp, ThumbsDown, Search, Sparkles, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BottomNavigation } from "@/components/BottomNavigation";

interface Question {
  id: string;
  userName: string;
  userInitials: string;
  userColor: string;
  question: string;
  answer: string;
  upvotes: number;
  downvotes: number;
}

const STORAGE_KEY = "studyup_community_questions";
const VOTES_STORAGE_KEY = "studyup_community_votes";

type VoteType = "upvote" | "downvote" | null;

const defaultQuestions: Question[] = [
  {
    id: "1",
    userName: "Thomas Ray",
    userInitials: "TR",
    userColor: "#dc2626",
    question: "How do I solve quadratic equations?",
    answer: "To solve quadratic equations, you can use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a. First, identify the coefficients a, b, and c from your equation in the form ax² + bx + c = 0, then substitute them into the formula.",
    upvotes: 24,
    downvotes: 2,
  },
  {
    id: "2",
    userName: "Ena Nolan",
    userInitials: "EN",
    userColor: "#f87171",
    question: "What's the difference between affect and effect?",
    answer: "Affect is usually a verb meaning to influence something, while effect is usually a noun meaning the result of a change. For example: 'The weather affects my mood' vs 'The effect of the weather on my mood is noticeable.'",
    upvotes: 18,
    downvotes: 1,
  },
  {
    id: "3",
    userName: "Leo On",
    userInitials: "LO",
    userColor: "#fb923c",
    question: "How does Newton's third law apply to rocket propulsion?",
    answer: "Newton's third law states that for every action, there's an equal and opposite reaction. In rockets, hot gases are expelled downward (action), which pushes the rocket upward (reaction). The momentum of the expelled gases equals the momentum gained by the rocket.",
    upvotes: 31,
    downvotes: 0,
  },
];

export default function Community() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  
  // Load questions from localStorage or use defaults
  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load questions from localStorage:", error);
    }
    return defaultQuestions;
  });

  // Track user votes: { questionId: "upvote" | "downvote" | null }
  const [userVotes, setUserVotes] = useState<Record<string, VoteType>>(() => {
    try {
      const stored = localStorage.getItem(VOTES_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load votes from localStorage:", error);
    }
    return {};
  });

  // Save questions to localStorage whenever they change
  const saveQuestions = (updatedQuestions: Question[]) => {
    setQuestions(updatedQuestions);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuestions));
    } catch (error) {
      console.error("Failed to save questions to localStorage:", error);
    }
  };

  // Save votes to localStorage whenever they change
  const saveVotes = (updatedVotes: Record<string, VoteType>) => {
    setUserVotes(updatedVotes);
    try {
      localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(updatedVotes));
    } catch (error) {
      console.error("Failed to save votes to localStorage:", error);
    }
  };

  const handleAskQuestion = () => {
    if (newQuestion.trim()) {
      const newQ: Question = {
        id: Date.now().toString(),
        userName: "You",
        userInitials: "YU",
        userColor: "#06b6d4",
        question: newQuestion.trim(),
        answer: "", // Blank answer as requested
        upvotes: 0,
        downvotes: 0,
      };
      saveQuestions([newQ, ...questions]);
      setNewQuestion("");
    }
  };

  const handleUpvote = (id: string) => {
    const currentVote = userVotes[id];
    let updatedQuestions = [...questions];
    let updatedVotes = { ...userVotes };

    if (currentVote === "upvote") {
      // Remove upvote
      updatedQuestions = questions.map((q) =>
        q.id === id ? { ...q, upvotes: Math.max(0, q.upvotes - 1) } : q
      );
      updatedVotes[id] = null;
    } else if (currentVote === "downvote") {
      // Switch from downvote to upvote
      updatedQuestions = questions.map((q) =>
        q.id === id
          ? { ...q, downvotes: Math.max(0, q.downvotes - 1), upvotes: q.upvotes + 1 }
          : q
      );
      updatedVotes[id] = "upvote";
    } else {
      // Add upvote
      updatedQuestions = questions.map((q) =>
        q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q
      );
      updatedVotes[id] = "upvote";
    }

    saveQuestions(updatedQuestions);
    saveVotes(updatedVotes);
  };

  const handleDownvote = (id: string) => {
    const currentVote = userVotes[id];
    let updatedQuestions = [...questions];
    let updatedVotes = { ...userVotes };

    if (currentVote === "downvote") {
      // Remove downvote
      updatedQuestions = questions.map((q) =>
        q.id === id ? { ...q, downvotes: Math.max(0, q.downvotes - 1) } : q
      );
      updatedVotes[id] = null;
    } else if (currentVote === "upvote") {
      // Switch from upvote to downvote
      updatedQuestions = questions.map((q) =>
        q.id === id
          ? { ...q, upvotes: Math.max(0, q.upvotes - 1), downvotes: q.downvotes + 1 }
          : q
      );
      updatedVotes[id] = "downvote";
    } else {
      // Add downvote
      updatedQuestions = questions.map((q) =>
        q.id === id ? { ...q, downvotes: q.downvotes + 1 } : q
      );
      updatedVotes[id] = "downvote";
    }

    saveQuestions(updatedQuestions);
    saveVotes(updatedVotes);
  };

  const filteredQuestions = questions.filter((q) =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <img
        className="absolute top-2 left-0 w-full h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
        style={{ imageRendering: '-webkit-optimize-contrast' }}
      />

      {/* Header */}
      <div className="pt-16 px-4 pb-4 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Community</h1>
          <p className="text-sm text-muted-foreground">Learn and help each other</p>
        </div>

        {/* Search Bar */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search for questions"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-gray-700"
            data-testid="input-search-questions"
          />
        </div>
      </div>

      {/* Questions List */}
      <main className="flex-1 p-4 pb-32 overflow-y-auto">
        <div className="space-y-3">
        {filteredQuestions.map((question) => (
          <Card
            key={question.id}
            className="p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm"
            data-testid={`card-question-${question.id}`}
          >
            {/* User Info */}
            <div className="flex items-center gap-3 mb-3">
              <Avatar data-testid={`avatar-user-${question.id}`}>
                <AvatarFallback
                  style={{ backgroundColor: question.userColor }}
                  className="text-white font-semibold"
                  data-testid={`avatar-initials-${question.id}`}
                >
                  {question.userInitials}
                </AvatarFallback>
              </Avatar>
              <span
                className="font-medium text-gray-900 dark:text-white"
                data-testid={`text-username-${question.id}`}
              >
                {question.userName}
              </span>
            </div>

            {/* Question */}
            <p
              className="text-gray-900 dark:text-white font-medium mb-2"
              data-testid={`text-question-${question.id}`}
            >
              {question.question}
            </p>

            {/* AI Answer Badge and Answer */}
            {question.answer && (
              <>
                <Badge
                  variant="secondary"
                  className="mb-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 flex items-center gap-1 w-fit"
                  data-testid={`badge-ai-answer-${question.id}`}
                >
                  <Sparkles className="w-3 h-3" />
                  AI Answer
                </Badge>
                <p
                  className="text-sm text-muted-foreground mb-3"
                  data-testid={`text-answer-${question.id}`}
                >
                  {question.answer}
                </p>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className={`flex items-center gap-1 ${
                  userVotes[question.id] === "upvote" ? "text-blue-600" : ""
                }`}
                onClick={() => handleUpvote(question.id)}
                data-testid={`button-upvote-${question.id}`}
              >
                <ThumbsUp
                  className={`w-4 h-4 ${
                    userVotes[question.id] === "upvote" ? "fill-blue-600" : ""
                  }`}
                />
                <span className="text-xs" data-testid={`count-upvotes-${question.id}`}>
                  {question.upvotes}
                </span>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className={`flex items-center gap-1 ${
                  userVotes[question.id] === "downvote" ? "text-red-600" : ""
                }`}
                onClick={() => handleDownvote(question.id)}
                data-testid={`button-downvote-${question.id}`}
              >
                <ThumbsDown
                  className={`w-4 h-4 ${
                    userVotes[question.id] === "downvote" ? "fill-red-600" : ""
                  }`}
                />
                <span className="text-xs" data-testid={`count-downvotes-${question.id}`}>
                  {question.downvotes}
                </span>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                data-testid={`button-comment-${question.id}`}
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
        </div>
      </main>

      {/* Ask Question Input (Fixed at bottom above nav) */}
      <div className="fixed bottom-[78px] left-0 right-0 p-4 bg-gradient-to-t from-blue-50 via-blue-50 to-transparent">
        <div className="flex gap-2">
          <Input
            placeholder="Ask a question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAskQuestion()}
            className="bg-white"
            data-testid="input-ask-question"
          />
          <Button
            onClick={handleAskQuestion}
            disabled={!newQuestion.trim()}
            data-testid="button-submit-question"
          >
            Ask
          </Button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
