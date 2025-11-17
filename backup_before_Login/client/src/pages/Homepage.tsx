import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNavigation } from "@/components/BottomNavigation";


export const Homepage = (): JSX.Element => {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 flex flex-col overflow-x-hidden relative">
      {/* Status Bar */}
      <div className="w-full h-11 flex items-center justify-center bg-white/30 backdrop-blur-sm">
        <img
          className="h-full w-full max-w-md object-contain"
          alt="Status bar"
          src="/figmaAssets/status-bar.svg"
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-start px-6 py-12">
        {/* Take Quiz Button */}
        <Link href="/quiz" className="w-full max-w-sm">
          <Button 
            className="w-full h-28 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 active:from-purple-300 active:to-pink-300 rounded-3xl shadow-lg transition-all"
            data-testid="button-take-quiz"
          >
            <span className="font-inter font-bold text-white text-4xl drop-shadow-md">
              Take Quiz
            </span>
          </Button>
        </Link>
      </div>

      <BottomNavigation />
    </main>
  );
};
