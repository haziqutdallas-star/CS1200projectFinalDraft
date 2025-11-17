import { ArrowRight, ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { QuizQuestion } from "@shared/schema";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const quizQuestions: QuizQuestion[] = [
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

export const Quiz = (): JSX.Element => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const question = quizQuestions[currentQuestion];

  const handleNext = async () => {
    if (selectedAnswer === null) return;

    if (currentQuestion < quizQuestions.length - 1) {
      setAnswers([...answers, selectedAnswer]);
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setIsSubmitting(true);
      const finalAnswers = [...answers, selectedAnswer];
      
      try {
        const response = await apiRequest("POST", "/api/quiz/submit", {
          answers: finalAnswers,
        });

        if (response.ok) {
          // Invalidate quiz results cache to fetch fresh data
          await queryClient.invalidateQueries({ queryKey: ["/api/quiz/results"] });
          setLocation("/quiz-results");
        } else {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to submit quiz. Please try again.",
          });
          setIsSubmitting(false);
        }
      } catch (error) {
        console.error("Quiz submission error:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "An error occurred while submitting your quiz.",
        });
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      <StatusBar />

      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3">
            <Link href="/home">
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-back"
                aria-label="Back to home"
                className="rounded-full bg-white/50"
              >
                <ArrowLeft className="w-5 h-5 text-blue-600" />
              </Button>
            </Link>
            <h1 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg">
              Learning Style Quiz
            </h1>
            <div className="w-10 h-10" />
          </div>

          <div className="w-full h-2 bg-white/30 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <Card className="bg-gradient-to-br from-blue-300 to-blue-200 border-0 rounded-3xl mb-6 overflow-hidden shadow-lg">
            <CardContent className="p-8">
              <p className="[font-family:'Inter',Helvetica] font-normal text-white text-lg text-center leading-relaxed">
                {question.question}
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-4">
            {question.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => setSelectedAnswer(index)}
                variant="default"
                size="lg"
                className={`w-full rounded-3xl no-default-hover-elevate ${
                  selectedAnswer === index
                    ? "bg-blue-600 border-blue-700 text-white"
                    : "bg-blue-400 border-blue-500 text-white"
                }`}
                data-testid={`button-option-${index}`}
              >
                <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                  {option}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-24 right-6">
        <Button
          size="icon"
          variant="ghost"
          onClick={handleNext}
          disabled={selectedAnswer === null || isSubmitting}
          className="rounded-full bg-white no-default-hover-elevate disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          data-testid="button-next"
        >
          {isSubmitting ? (
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <ArrowRight className="w-6 h-6 text-blue-500" />
          )}
        </Button>
      </div>

      <BottomNavigation />
    </div>
  );
};
