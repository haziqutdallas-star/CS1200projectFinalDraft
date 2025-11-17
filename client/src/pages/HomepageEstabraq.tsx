import React from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNavigation } from "@/components/BottomNavigation";

const menuItems = [
  {
    title: "Results of Learning Style Quiz",
    description: "View the results of your quiz again, or retake it.",
  },
  {
    title: "Community Q&A",
    description: "View other users questions-- down vote and up vote them",
  },
  {
    title: "Study Plan",
    description: "Personalized study plan based on deadlines ad input to AI",
  },
  {
    title: "Study Calendar",
    description: "Track your goals, deadlines, and study sessions",
  },
  {
    title: "Ask AI",
    description: "Ask AI questions and get instant answers",
  },
];

export const HomepageEstabraq = (): JSX.Element => {
  return (
    <div className="w-full min-w-[375px] min-h-[812px] relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50">
      <img
        className="absolute top-2 left-0 w-[367px] h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
      />

      <main className="pt-[65px] px-6 pb-24">
        <Card className="mb-4 rounded-[10px] overflow-hidden bg-gradient-to-br from-blue-400 to-blue-200 border-0">
          <CardContent className="p-6">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-[normal] mb-6">
              Welcome back!
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-[normal]">
              You&apos;ve almost hit your goal for the week. Keep going!🎉
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3">
          {menuItems.map((item, index) => {
            // First card links to quiz results page
            if (index === 0) {
              return (
                <Link key={index} href="/quiz-results" className="w-full">
                  <Card
                    className="bg-white rounded-[10px] overflow-hidden border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    data-testid="card-quiz-results"
                  >
                    <CardContent className="p-4">
                      <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[15px] text-center tracking-[0] leading-[normal] mb-2">
                        {item.title}
                      </h2>
                      <p className="[font-family:'Inter',Helvetica] font-bold text-[#828282] text-[15px] text-center tracking-[0] leading-[normal]">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            }
            
            // Study Plan card links to study plan page
            if (index === 2) {
              return (
                <Link key={index} href="/study-plan" className="w-full">
                  <Card
                    className="bg-white rounded-[10px] overflow-hidden border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    data-testid="card-study-plan"
                  >
                    <CardContent className="p-4">
                      <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[15px] text-center tracking-[0] leading-[normal] mb-2">
                        {item.title}
                      </h2>
                      <p className="[font-family:'Inter',Helvetica] font-bold text-[#828282] text-[15px] text-center tracking-[0] leading-[normal]">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            }
            
            // Study Calendar card links to calendar page
            if (index === 3) {
              return (
                <Link key={index} href="/calendar" className="w-full">
                  <Card
                    className="bg-white rounded-[10px] overflow-hidden border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    data-testid="card-calendar"
                  >
                    <CardContent className="p-4">
                      <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[15px] text-center tracking-[0] leading-[normal] mb-2">
                        {item.title}
                      </h2>
                      <p className="[font-family:'Inter',Helvetica] font-bold text-[#828282] text-[15px] text-center tracking-[0] leading-[normal]">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            }
            
            // Other cards remain non-clickable for now
            return (
              <Card
                key={index}
                className="bg-white rounded-[10px] overflow-hidden border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-4">
                  <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[15px] text-center tracking-[0] leading-[normal] mb-2">
                    {item.title}
                  </h2>
                  <p className="[font-family:'Inter',Helvetica] font-bold text-[#828282] text-[15px] text-center tracking-[0] leading-[normal]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
