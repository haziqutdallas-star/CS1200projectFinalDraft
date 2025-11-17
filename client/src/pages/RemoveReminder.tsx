/**
 * RemoveReminder Component
 * 
 * This page allows users to select and remove reminders from their calendar.
 * Users can check the reminders they want to remove and confirm the deletion.
 * 
 * Key Features:
 * - Displays all current reminders with checkboxes
 * - Color-coded circles for visual identification
 * - Back navigation to return to calendar
 * - Removes selected reminders when confirmed
 */

import { ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useReminders } from "@/contexts/RemindersContext";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

export const RemoveReminder = (): JSX.Element => {
  const [, setLocation] = useLocation();
  
  /**
   * Get reminders from context
   * This allows the page to display all reminders and remove them when confirmed
   */
  const { reminders, removeMultipleReminders } = useReminders();

  /**
   * State: selectedReminders
   * Tracks which reminders are currently selected for removal
   * Uses a Set to efficiently store unique reminder IDs
   */
  const [selectedReminders, setSelectedReminders] = useState<Set<string>>(new Set());

  /**
   * toggleReminder Function
   * Adds or removes a reminder from the selection
   * 
   * @param id - The ID of the reminder to toggle
   * 
   * How it works:
   * 1. Creates a copy of the current selection
   * 2. If the reminder is already selected, removes it
   * 3. If the reminder is not selected, adds it
   * 4. Updates the state with the new selection
   */
  const toggleReminder = (id: string) => {
    const newSelection = new Set(selectedReminders);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedReminders(newSelection);
  };

  /**
   * handleRemove Function
   * Removes all selected reminders from the shared context
   * 
   * How it works:
   * 1. Converts the Set of IDs to an array
   * 2. Calls removeMultipleReminders from context
   * 3. Clears the selection
   * 4. Navigates back to the calendar page
   * 
   * This will automatically update the calendar and all other pages
   * that use the RemindersContext
   */
  const handleRemove = () => {
    // Convert Set to array and remove from context
    removeMultipleReminders(Array.from(selectedReminders));
    setSelectedReminders(new Set());
    
    // Navigate back to calendar
    setLocation("/calendar");
  };

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {/* Page Title */}
          <h1 className="font-inter font-bold text-[#4a90e2] text-4xl mb-2" data-testid="text-remove-reminder-title">
            Calendar
          </h1>
          
          {/* Instructions */}
          <p className="font-inter text-[#6b7280] text-base mb-8" data-testid="text-instructions">
            Select which reminder you would like to remove
          </p>

          {/* Reminders List */}
          <div className="space-y-4 mb-12">
            {reminders.map((reminder) => {
              const isSelected = selectedReminders.has(reminder.id);
              
              return (
                <button
                  key={reminder.id}
                  onClick={() => toggleReminder(reminder.id)}
                  className="w-full flex items-center gap-4 p-4 bg-transparent hover:bg-white/30 rounded-lg transition-colors"
                  data-testid={`reminder-item-${reminder.id}`}
                >
                  {/* Checkbox Circle */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-gray-300 flex-shrink-0"
                    style={{ backgroundColor: reminder.color }}
                  >
                    {/* Checkmark when selected */}
                    {isSelected && (
                      <svg
                        className="w-6 h-6 text-blue-600"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  
                  {/* Reminder Name */}
                  <span className="font-inter text-[#6b7280] text-base text-left">
                    {reminder.task}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Remove Button - Only show if reminders are selected */}
          {selectedReminders.size > 0 && (
            <Button
              onClick={handleRemove}
              className="w-full bg-red-400 hover:bg-red-500 text-white font-inter font-semibold rounded-full border-0"
              data-testid="button-confirm-remove"
            >
              Remove Selected ({selectedReminders.size})
            </Button>
          )}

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

      {/* Bottom Navigation Bar */}
      <BottomNavigation />
    </div>
  );
};
