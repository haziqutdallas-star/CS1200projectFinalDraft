import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BottomNavigation } from "@/components/BottomNavigation";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

const DEFAULT_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "About how often does your mind wander away from the task at hand?",
    options: ["0 times", "1-3 times", "4-7 times", "7+ times"],
  },
  {
    id: 2,
    question: "How do you prefer to learn new information?",
    options: ["Visual aids", "Listening to lectures", "Hands-on practice", "Reading texts"],
  },
  {
    id: 3,
    question: "What environment helps you focus best?",
    options: ["Complete silence", "Background music", "Quiet with some noise", "Busy environment"],
  },
];

export default function AdminQuizEdit() {
  const [, params] = useRoute("/admin/quiz/:id");
  const [, setLocation] = useLocation();
  const questionId = params?.id ? parseInt(params.id) : 1;
  
  const [questions, setQuestions] = useState<QuizQuestion[]>(DEFAULT_QUESTIONS);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);

  useEffect(() => {
    // Load saved questions from localStorage
    const savedQuestions = localStorage.getItem("studyup_quiz_questions");
    if (savedQuestions) {
      const parsed = JSON.parse(savedQuestions);
      setQuestions(parsed);
      setCurrentQuestion(parsed.find((q: QuizQuestion) => q.id === questionId) || null);
    } else {
      setCurrentQuestion(DEFAULT_QUESTIONS.find(q => q.id === questionId) || null);
    }
  }, [questionId]);

  const handleQuestionChange = (value: string) => {
    if (currentQuestion) {
      setCurrentQuestion({ ...currentQuestion, question: value });
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    if (currentQuestion) {
      const newOptions = [...currentQuestion.options];
      newOptions[index] = value;
      setCurrentQuestion({ ...currentQuestion, options: newOptions });
    }
  };

  const handleSave = () => {
    if (currentQuestion) {
      const updatedQuestions = questions.map(q => 
        q.id === currentQuestion.id ? currentQuestion : q
      );
      setQuestions(updatedQuestions);
      localStorage.setItem("studyup_quiz_questions", JSON.stringify(updatedQuestions));
      setLocation("/admin/quiz");
    }
  };

  if (!currentQuestion) return null;

  const progress = (questionId / questions.length) * 100;

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <img
        className="absolute top-2 left-0 w-full h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
        style={{ imageRendering: '-webkit-optimize-contrast' }}
      />

      <main className="flex-1 pt-16 px-6 pb-32 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <h1 className="font-normal text-white text-lg mb-3" data-testid="text-quiz-title">
            Learning Style Quiz
          </h1>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-white/30 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>

          {/* Question Text - Editable */}
          <div className="bg-gradient-to-br from-blue-300 to-blue-200 border-0 rounded-3xl mb-6 p-6 shadow-lg">
            <Textarea
              value={currentQuestion.question}
              onChange={(e) => handleQuestionChange(e.target.value)}
              className="w-full bg-transparent border-0 text-white text-lg text-center placeholder:text-white/70 resize-none min-h-[80px] focus-visible:ring-0 p-0"
              data-testid="textarea-question"
            />
          </div>

          {/* Answer Options - Editable */}
          <div className="flex flex-col gap-4 mb-8">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                className="bg-blue-400/60 rounded-3xl p-4 shadow-sm"
              >
                <Textarea
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="w-full bg-transparent border-0 text-white text-center placeholder:text-white/70 resize-none min-h-[40px] focus-visible:ring-0 p-0"
                  data-testid={`textarea-option-${index}`}
                />
              </div>
            ))}
          </div>

          {/* Done Button */}
          <div className="flex justify-center mb-8">
            <Button
              onClick={handleSave}
              className="bg-green-300 hover:bg-green-400 text-gray-900 font-semibold px-16 py-6 text-lg rounded-3xl border-0 shadow-lg"
              data-testid="button-done"
            >
              Done
            </Button>
          </div>
        </div>
      </main>

      {/* Arrow Button */}
      <div className="fixed bottom-24 right-6">
        <Button
          size="icon"
          variant="ghost"
          onClick={handleSave}
          className="rounded-full bg-white shadow-lg w-12 h-12"
          data-testid="button-next"
        >
          <ArrowRight className="w-6 h-6 text-blue-500" />
        </Button>
      </div>

      <BottomNavigation />
    </div>
  );
}
