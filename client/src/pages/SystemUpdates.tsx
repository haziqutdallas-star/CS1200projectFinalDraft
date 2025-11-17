import React from "react";
import { Link } from "wouter";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

const updatesList = [
  "AI Schedule updates can be compared to your original schedule.",
  "Quiz has more questions added",
  "UI has been moved around",
  "Customization for text sizes",
];

export const SystemUpdates = (): JSX.Element => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#b7e8ff] via-[#d6f1ff] to-[#f0f8ff] flex flex-col">
      <div className="max-w-[375px] mx-auto w-full flex-1 flex flex-col relative">
        <StatusBar />

        <header className="flex flex-col gap-1 px-4 pt-3 pb-6">
          <h1 className="font-semibold text-black text-4xl tracking-tight leading-tight">
            System Changes
          </h1>
          <p className="font-semibold text-black text-xl tracking-tight">
            Version 1.00.24.1
          </p>
        </header>

        <main className="px-4 pb-24 flex-1">
          <ul className="font-semibold text-black text-lg leading-relaxed list-disc pl-5 space-y-3 marker:text-[#0b4a6f]">
            {updatesList.map((update, index) => (
              <li key={index}>{update}</li>
            ))}
          </ul>
        </main>

        <BottomNavigation />
      </div>
    </div>
  );
};
