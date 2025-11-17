/**
 * AddReminder Component (Step 1)
 * 
 * First step of the add reminder flow where users:
 * - Enter the reminder name/description
 * - Select a color for visual identification
 * 
 * After completing this step, proceeds to AddReminderDate (Step 2)
 */

import { ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useReminders } from "@/contexts/RemindersContext";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

/**
 * Available color options for reminders
 * Users can choose any of these colors to visually identify their reminders
 */
const COLORS = [
  "#ef4444", // Red
  "#ffffff", // White
  "#1f2937", // Dark Gray/Black
  "#9ca3af", // Light Gray
  "#f97316", // Orange
  "#84cc16", // Lime/Olive
  "#fef08a", // Yellow
  "#22c55e", // Green
  "#06b6d4", // Cyan
  "#3b82f6", // Blue
  "#a855f7", // Purple
  "#ec4899", // Pink
];

export const AddReminder = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { setDraftReminder } = useReminders();
  
  const [reminderName, setReminderName] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  /**
   * handleNext Function
   * Validates the form and proceeds to step 2 (date selection)
   * 
   * Validation:
   * - Reminder name must not be empty
   * - A color must be selected
   */
  const handleNext = () => {
    if (!reminderName.trim()) {
      alert("Please enter a reminder name");
      return;
    }
    
    if (!selectedColor) {
      alert("Please select a color");
      return;
    }

    // Save draft to context
    setDraftReminder({
      task: reminderName.trim(),
      color: selectedColor,
    });

    // Navigate to step 2
    setLocation("/add-reminder/date");
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {/* Page Title */}
          <h1 className="font-inter font-bold text-[#4a90e2] text-4xl mb-6" data-testid="text-add-reminder-title">
            Calendar
          </h1>
          
          {/* Instructions */}
          <p className="font-inter text-[#6b7280] text-base mb-4" data-testid="text-instructions">
            Please label the reminder you would like to add:
          </p>

          {/* Text Input */}
          <textarea
            value={reminderName}
            onChange={(e) => setReminderName(e.target.value)}
            placeholder="Enter here"
            className="w-full h-32 p-4 bg-white rounded-lg border border-gray-300 font-inter text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 mb-6"
            data-testid="input-reminder-name"
          />

          {/* Color Picker Section */}
          <p className="font-inter text-[#6b7280] text-base mb-4" data-testid="text-color-question">
            What color should this reminder be?
          </p>

          {/* Color Grid */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {COLORS.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(color)}
                className={`
                  w-full aspect-square rounded-full border-4 transition-all
                  ${selectedColor === color ? "border-blue-500 scale-110" : "border-gray-300"}
                `}
                style={{ backgroundColor: color }}
                data-testid={`color-option-${index}`}
                aria-label={`Color ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <Button
            onClick={handleNext}
            className="w-full bg-blue-300 hover:bg-blue-400 text-white font-inter font-semibold rounded-lg border-0 mb-4"
            data-testid="button-next"
          >
            Next
          </Button>

          {/* Back Arrow */}
          <Link href="/calendar">
            <button
              className="fixed bottom-24 left-6 w-12 h-12 flex items-center justify-center bg-white/50 hover:bg-white/70 rounded-full transition-colors"
              data-testid="button-back"
            >
              <ArrowLeft className="w-6 h-6 text-[#4a90e2]" />
            </button>
          </Link>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
