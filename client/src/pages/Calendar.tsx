/**
 * Calendar Component
 * 
 * This page displays a monthly calendar view with upcoming deadlines.
 * It shows the current month and allows users to track important dates and deadlines.
 * 
 * Key Features:
 * - Monthly calendar grid showing all dates
 * - Current date indicator
 * - Visual reminder markers on calendar dates (colored dots)
 * - Upcoming deadlines section with countdown
 * - Add/Remove reminder buttons
 */

import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useReminders } from "@/contexts/RemindersContext";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";
import type { Reminder } from "@/contexts/RemindersContext";

export const Calendar = (): JSX.Element => {
  /**
   * Get reminders from context
   * This allows the calendar to display reminders added through the AddReminder flow
   * and reflect deletions from the RemoveReminder page
   */
  const { reminders } = useReminders();
  
  /**
   * Get current date information dynamically
   */
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // JavaScript months are 0-indexed
  const currentDay = now.getDate();
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const currentMonthName = monthNames[now.getMonth()];
  
  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  /**
   * Generate calendar grid for the current month
   * Dynamically calculates first day of month and number of days
   */
  const generateCalendarDays = () => {
    const days = [];
    
    // Get first day of current month (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const firstDay = new Date(currentYear, now.getMonth(), 1).getDay();
    
    // Convert to Monday-based index (Monday = 0, Sunday = 6)
    const firstDayMonday = firstDay === 0 ? 6 : firstDay - 1;
    
    // Add empty cells for days before the 1st
    for (let i = 0; i < firstDayMonday; i++) {
      days.push("");
    }
    
    // Get number of days in current month
    const daysInMonth = new Date(currentYear, now.getMonth() + 1, 0).getDate();
    
    // Add all days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day.toString());
    }
    
    // Fill remaining cells with empty strings to complete the last week (if needed)
    const remainingCells = 7 - (days.length % 7);
    if (remainingCells < 7) {
      for (let i = 0; i < remainingCells; i++) {
        days.push("");
      }
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  /**
   * getRemindersForDate Function
   * Returns all reminders that fall on a specific date in the current month
   * 
   * @param day - The day number to check
   * @returns Array of reminders for that date
   */
  const getRemindersForDate = (day: number) => {
    return reminders.filter(
      reminder => 
        reminder.date === day && 
        reminder.month === currentMonth && 
        reminder.year === currentYear
    );
  };

  /**
   * Calculate "days until" for the upcoming deadlines list
   * This converts the absolute date to relative days from today
   */
  const upcomingDeadlines = reminders
    .map(reminder => {
      // Calculate the actual date of the reminder
      const reminderDate = new Date(reminder.year, reminder.month - 1, reminder.date);
      const todayDate = new Date(currentYear, now.getMonth(), currentDay);
      
      // Calculate difference in days
      const timeDiff = reminderDate.getTime() - todayDate.getTime();
      const daysUntil = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      return {
        task: reminder.task,
        daysUntil: daysUntil,
        color: reminder.color,
      };
    })
    .filter(deadline => deadline.daysUntil >= 0) // Only show future/today deadlines
    .sort((a, b) => a.daysUntil - b.daysUntil); // Sort by soonest first

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar */}
      <StatusBar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {/* Page Title */}
          <h1 className="font-inter font-bold text-[#4a90e2] text-4xl mb-2" data-testid="text-calendar-title">
            Calendar
          </h1>
          
          {/* Current Date Display */}
          <p className="font-inter text-[#6b7280] text-base mb-6" data-testid="text-current-date">
            Today is {currentMonthName} {currentDay}, {currentYear}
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
                  const isToday = day === currentDay.toString();
                  const dayReminders = dayNumber ? getRemindersForDate(dayNumber) : [];
                  
                  return (
                    <div
                      key={index}
                      className={`
                        aspect-square flex flex-col items-center justify-center rounded-md relative
                        font-inter text-sm
                        ${day === "" ? "invisible" : ""}
                        ${isToday ? "bg-[#4a90e2] text-white font-bold" : "text-black"}
                      `}
                      data-testid={`calendar-day-${index}`}
                    >
                      {/* Day Number */}
                      <span className={dayReminders.length > 0 ? "mb-1" : ""}>
                        {day}
                      </span>
                      
                      {/* Reminder Indicators (colored dots) - Made bigger */}
                      {dayReminders.length > 0 && (
                        <div className="flex gap-1 items-center">
                          {dayReminders.slice(0, 3).map((reminder, reminderIndex) => (
                            <div
                              key={reminderIndex}
                              className="w-2.5 h-2.5 rounded-full border border-gray-400"
                              style={{ backgroundColor: reminder.color }}
                              title={reminder.task}
                              data-testid={`reminder-dot-${reminder.id}`}
                            />
                          ))}
                          {/* Show a count badge if more than 3 reminders */}
                          {dayReminders.length > 3 && (
                            <span className="text-[8px] font-bold ml-0.5">
                              +{dayReminders.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines Section */}
          <Card 
            className="mb-6 bg-gradient-to-br from-blue-300 to-blue-200 border-0 shadow-sm rounded-lg overflow-hidden"
            data-testid="card-deadlines"
          >
            <CardContent className="p-5">
              <h2 className="font-inter font-semibold text-white text-base mb-3">
                Upcoming Deadlines:
              </h2>
              
              {/* Deadlines List with colored circles */}
              {upcomingDeadlines.length > 0 ? (
                <ul className="space-y-2">
                  {upcomingDeadlines.map((deadline, index) => (
                    <li
                      key={index}
                      className="font-inter text-white text-sm flex items-center gap-2"
                      data-testid={`deadline-item-${index}`}
                    >
                      {/* Colored circle matching reminder color */}
                      <div
                        className="w-2.5 h-2.5 rounded-full border border-white flex-shrink-0"
                        style={{ backgroundColor: deadline.color }}
                      />
                      <span>
                        {deadline.task} in {deadline.daysUntil} day{deadline.daysUntil !== 1 ? 's' : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-inter text-white text-sm">
                  No upcoming deadlines
                </p>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <Link href="/add-reminder" className="flex-1">
              <Button
                className="w-full bg-[#d4f4dd] hover:bg-[#c0ecc9] text-black font-inter font-semibold rounded-full border-0"
                data-testid="button-add-reminder"
              >
                Add Reminder
              </Button>
            </Link>
            <Link href="/remove-reminder" className="flex-1">
              <Button
                className="w-full bg-[#ffd4e5] hover:bg-[#ffc0d9] text-black font-inter font-semibold rounded-full border-0"
                data-testid="button-remove-reminder"
              >
                Remove Reminder
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
