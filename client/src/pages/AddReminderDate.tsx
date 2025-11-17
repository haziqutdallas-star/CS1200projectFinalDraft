/**
 * AddReminderDate Component (Step 2)
 * 
 * Second step of the add reminder flow where users:
 * - Select a date on the calendar for the reminder
 * - Confirm and save the reminder
 * 
 * This step requires that Step 1 (AddReminder) was completed first
 */

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useReminders } from "@/contexts/RemindersContext";
import { BottomNavigation } from "@/components/BottomNavigation";

export const AddReminderDate = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { draftReminder, addReminder, setDraftReminder } = useReminders();
  
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  /**
   * Guard: Redirect to step 1 if no draft exists
   * This prevents users from accessing step 2 directly
   */
  useEffect(() => {
    if (!draftReminder) {
      setLocation("/add-reminder");
    }
  }, [draftReminder, setLocation]);

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = 15; // November 15, 2025
  
  /**
   * Generate calendar grid for November 2025
   * Same logic as the main Calendar page
   */
  const generateCalendarDays = () => {
    const days = [];
    
    // November 2025 starts on Saturday, so we need 5 empty cells (Mon-Fri)
    for (let i = 0; i < 5; i++) {
      days.push("");
    }
    
    // Add all 30 days of November
    for (let day = 1; day <= 30; day++) {
      days.push(day.toString());
    }
    
    // Fill remaining cells to complete the last week
    const remainingCells = 7 - (days.length % 7);
    if (remainingCells < 7) {
      for (let i = 1; i <= remainingCells; i++) {
        days.push(i.toString());
      }
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  /**
   * handleDone Function
   * Creates and saves the reminder with all collected data
   */
  const handleDone = () => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    if (!draftReminder) {
      return;
    }

    // Create the complete reminder
    addReminder({
      task: draftReminder.task,
      color: draftReminder.color,
      date: selectedDate,
      month: 11, // November
      year: 2025,
    });

    // Clear draft
    setDraftReminder(null);

    // Navigate back to calendar
    setLocation("/calendar");
  };

  /**
   * handleCancel Function
   * Cancels the add reminder flow and clears draft data
   */
  const handleCancel = () => {
    setDraftReminder(null);
    setLocation("/calendar");
  };

  // Don't render if no draft (will redirect anyway)
  if (!draftReminder) {
    return <div />;
  }

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <img
        className="absolute top-2 left-0 w-full h-11 object-contain px-4"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
      />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {/* Page Title */}
          <h1 className="font-inter font-bold text-[#4a90e2] text-4xl mb-2" data-testid="text-calendar-title">
            Calendar
          </h1>
          
          {/* Current Date Display */}
          <p className="font-inter text-[#6b7280] text-base mb-6" data-testid="text-current-date">
            Today is November {today}, 2025
          </p>

          {/* Calendar Grid */}
          <Card className="mb-6 bg-white border-0 shadow-sm rounded-lg overflow-hidden" data-testid="card-calendar">
            <CardContent className="p-4">
              {/* Days of Week Header */}
              <div className="grid grid-cols-7 gap-2 mb-3">
                {daysOfWeek.map((day, index) => (
                  <div
                    key={index}
                    className="text-center font-inter font-semibold text-black text-xs"
                    data-testid={`text-weekday-${index}`}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days Grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => {
                  const dayNumber = day ? parseInt(day) : 0;
                  const isToday = day === today.toString();
                  const isCurrentMonth = index >= 5 && index < 35;
                  const isSelected = dayNumber === selectedDate;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => dayNumber && isCurrentMonth && setSelectedDate(dayNumber)}
                      disabled={!day || !isCurrentMonth}
                      className={`
                        aspect-square flex items-center justify-center rounded-md
                        font-inter text-sm transition-colors
                        ${day === "" ? "invisible" : ""}
                        ${isSelected ? "bg-blue-500 text-white font-bold" : ""}
                        ${!isSelected && isToday ? "bg-[#4a90e2] text-white font-bold" : ""}
                        ${!isSelected && !isToday ? "text-black hover:bg-blue-100" : ""}
                        ${!isCurrentMonth && day !== "" ? "text-gray-400" : ""}
                        ${isCurrentMonth ? "cursor-pointer" : "cursor-not-allowed"}
                      `}
                      data-testid={`calendar-day-${index}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <p className="font-inter text-[#6b7280] text-base text-center mb-6" data-testid="text-instructions">
            Choose the day you would like to add the reminder to.
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleDone}
              className="w-full bg-blue-300 hover:bg-blue-400 text-white font-inter font-semibold rounded-lg border-0"
              data-testid="button-done"
            >
              Done
            </Button>
            <Button
              onClick={handleCancel}
              className="w-full bg-red-300 hover:bg-red-400 text-white font-inter font-semibold rounded-lg border-0"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <BottomNavigation />
    </div>
  );
};
