import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import confetti from "canvas-confetti";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import { useQuery } from "@tanstack/react-query";
import type { QuizResult } from "@shared/schema";

export const QuizResults = (): JSX.Element => {
  const { data, isLoading } = useQuery<{ success: boolean; result: QuizResult | null }>({
    queryKey: ["/api/quiz/results"],
  });
  useEffect(() => {
    if (!data?.result) return;

    const duration = 500;
    const animationEnd = Date.now() + duration;
    const colors = ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"];
    let animationFrameId: number;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });

      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < animationEnd) {
        animationFrameId = requestAnimationFrame(frame);
      }
    };

    frame();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [data]);

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar - iOS-style top bar */}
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
              style={{ width: data?.result ? "100%" : "0%" }}
            />
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          ) : !data?.result ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Card className="bg-gradient-to-br from-blue-300/70 to-blue-200/60 border-0 rounded-3xl mb-6 overflow-hidden shadow-md w-full">
                <CardContent className="p-8">
                  <p className="[font-family:'Inter',Helvetica] font-normal text-white text-lg text-center leading-relaxed mb-6">
                    You must take the quiz before seeing your results
                  </p>
                  <Link href="/quiz" className="w-full block">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="w-full rounded-3xl bg-blue-500 text-white relative"
                      data-testid="button-take-quiz"
                    >
                      <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                        Take Quiz
                      </span>
                      <ArrowRight className="w-5 h-5 absolute right-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              <h2 className="[font-family:'Inter',Helvetica] font-bold text-white text-4xl text-center mb-6">
                Results
              </h2>

              <Card className="bg-gradient-to-br from-blue-300/70 to-blue-200/60 border-0 rounded-3xl mb-4 overflow-hidden shadow-md">
                <CardContent className="p-6">
                  <p className="[font-family:'Inter',Helvetica] font-normal text-white text-lg text-center leading-relaxed whitespace-pre-line">
                    {data.result.learningStyleType}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-400/80 to-blue-300/70 border-0 rounded-3xl mb-4 overflow-hidden shadow-md">
                <CardContent className="p-6">
                  <ul className="space-y-2 text-white [font-family:'Inter',Helvetica] font-normal text-sm">
                    {data.result.characteristics.map((characteristic, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{characteristic}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-400/80 to-blue-300/70 border-0 rounded-3xl mb-6 overflow-hidden shadow-md">
                <CardContent className="p-6">
                  <ul className="space-y-2 text-white [font-family:'Inter',Helvetica] font-normal text-sm">
                    {data.result.studyTips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-4">
                <Link href="/quiz" className="w-full">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full rounded-3xl bg-blue-300/60 text-white relative"
                    data-testid="button-retake-quiz"
                  >
                    <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                      Retake Quiz
                    </span>
                    <ArrowRight className="w-5 h-5 absolute right-4" />
                  </Button>
                </Link>

                <Link href="/study-plan" className="w-full">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full rounded-3xl bg-blue-300/60 text-white relative"
                    data-testid="button-study-plan"
                  >
                    <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                      Personalized Study Plan
                    </span>
                    <ArrowRight className="w-5 h-5 absolute right-4" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
