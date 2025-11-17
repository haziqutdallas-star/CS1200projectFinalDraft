/**
 * StudyPlan Component
 * 
 * This page displays a daily study schedule with real-time tracking functionality.
 * It shows what activity you should be doing at any given time based on the current time.
 * 
 * Key Features:
 * - Displays a full day's study schedule organized by sessions (Morning, Afternoon, Evening)
 * - Tracks current time and highlights which activity you're currently on
 * - Updates automatically every 30 seconds to stay current
 * - Shows a status card at the top telling you what part of your schedule you're on
 */

import { Loader2, ArrowLeft } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

/**
 * ScheduleItem Interface
 * Represents a single activity in the schedule (e.g., "Calculus formula review" from 9:00-9:25)
 * 
 * @property time - Start time in "H:MM" format (e.g., "9:00")
 * @property endTime - End time in "H:MM" format (e.g., "9:25")
 * @property description - What the activity is (e.g., "Calculus formula review")
 * @property startMinutes - Start time converted to minutes since midnight (e.g., 540 for 9:00 AM)
 * @property endMinutes - End time converted to minutes since midnight (e.g., 565 for 9:25 AM)
 */
interface ScheduleItem {
  time: string;
  endTime: string;
  description: string;
  startMinutes: number;
  endMinutes: number;
}

/**
 * Session Interface
 * Represents a study session containing multiple activities (e.g., "Morning Session")
 * 
 * @property name - Name of the session (e.g., "Morning Session")
 * @property emoji - Visual indicator for the session (e.g., "☀️" for morning)
 * @property items - Array of schedule items that belong to this session
 */
interface Session {
  name: string;
  emoji: string;
  items: ScheduleItem[];
}

/**
 * parseTime Function
 * Converts a time string like "9:00" into total minutes since midnight
 * 
 * @param time - Time string in "H:MM" format
 * @returns Total minutes since midnight (e.g., "9:00" returns 540)
 * 
 * Example: "9:00" → 9 hours × 60 minutes = 540 minutes
 *          "13:30" → 13 hours × 60 + 30 minutes = 810 minutes
 */
function parseTime(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * getCurrentTimeInMinutes Function
 * Gets the current time and converts it to minutes since midnight
 * 
 * @returns Current time in minutes since midnight
 * 
 * Example: If it's currently 2:30 PM (14:30), this returns:
 *          14 hours × 60 + 30 minutes = 870 minutes
 */
function getCurrentTimeInMinutes(): number {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

export const StudyPlan = (): JSX.Element => {
  /**
   * State: currentTime
   * Stores the current date/time to trigger re-renders when time changes
   * This ensures the component updates to show the correct current activity
   */
  const [currentTime, setCurrentTime] = useState(new Date());

  /**
   * useEffect Hook - Auto-Update Timer
   * 
   * This effect runs when the component first loads and sets up a timer
   * that updates the current time every 30 seconds (30000 milliseconds).
   * This keeps the "current activity" indicator accurate without requiring a page refresh.
   * 
   * The cleanup function (return statement) clears the timer when the component unmounts
   * to prevent memory leaks.
   */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000); // Update every 30 seconds

    // Cleanup: Clear the timer when component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array means this runs once on mount

  /**
   * Schedule Data
   * 
   * This defines the entire day's study schedule, organized into three sessions:
   * - Morning Session (9:00 AM - 11:45 AM)
   * - Afternoon Session (1:00 PM - 3:10 PM)
   * - Evening Session (7:00 PM - 9:10 PM)
   * 
   * Each activity includes:
   * - time/endTime: Human-readable times (e.g., "9:00")
   * - startMinutes/endMinutes: Times converted to minutes for easy comparison
   * - description: What the activity is
   * 
   * Note: Times are stored as minutes since midnight to make it easy to check
   * if the current time falls within an activity's time range.
   */
  const schedule: Session[] = [
    {
      name: "Morning Session",
      emoji: "☀️",
      items: [
        { time: "9:00", endTime: "9:25", description: "Calculus formula review", startMinutes: 540, endMinutes: 565 },
        { time: "9:25", endTime: "9:35", description: "Break", startMinutes: 565, endMinutes: 575 },
        { time: "9:35", endTime: "10:00", description: "Do past midterm questions", startMinutes: 575, endMinutes: 600 },
        { time: "10:00", endTime: "10:10", description: "Break", startMinutes: 600, endMinutes: 610 },
        { time: "10:10", endTime: "10:45", description: "Physics Homework", startMinutes: 610, endMinutes: 645 },
        { time: "10:45", endTime: "10:55", description: "Break", startMinutes: 645, endMinutes: 655 },
        { time: "10:55", endTime: "11:45", description: "Physics Homework", startMinutes: 655, endMinutes: 705 },
      ],
    },
    {
      name: "Afternoon Session",
      emoji: "🌤️",
      items: [
        { time: "1:00", endTime: "1:25", description: "Paper research", startMinutes: 780, endMinutes: 805 },
        { time: "1:25", endTime: "1:35", description: "Break", startMinutes: 805, endMinutes: 815 },
        { time: "1:35", endTime: "2:10", description: "First draft of paper", startMinutes: 815, endMinutes: 850 },
        { time: "2:10", endTime: "2:20", description: "Break", startMinutes: 850, endMinutes: 860 },
        { time: "2:20", endTime: "3:00", description: "Calculus review flashcards", startMinutes: 860, endMinutes: 900 },
        { time: "3:00", endTime: "3:10", description: "Break", startMinutes: 900, endMinutes: 910 },
      ],
    },
    {
      name: "Evening Session",
      emoji: "🌙",
      items: [
        { time: "7:00", endTime: "7:25", description: "Finish Physics homework", startMinutes: 1020, endMinutes: 1045 },
        { time: "7:25", endTime: "7:35", description: "Break", startMinutes: 1045, endMinutes: 1055 },
        { time: "7:35", endTime: "8:10", description: "Continue writing first draft", startMinutes: 1055, endMinutes: 1090 },
        { time: "8:10", endTime: "8:20", description: "Break", startMinutes: 1090, endMinutes: 1100 },
        { time: "8:20", endTime: "9:00", description: "Review Calculus review packet", startMinutes: 1100, endMinutes: 1140 },
        { time: "9:00", endTime: "9:10", description: "Plan for tomorrow", startMinutes: 1140, endMinutes: 1150 },
      ],
    },
  ];

  /**
   * getCurrentActivity Function
   * 
   * This is the core time-tracking logic. It determines which activity (if any)
   * you should be doing right now based on the current time.
   * 
   * How it works:
   * 1. Gets the current time in minutes since midnight
   * 2. Loops through all sessions (Morning, Afternoon, Evening)
   * 3. For each session, loops through all activities
   * 4. Checks if current time falls within any activity's time range
   * 5. If a match is found, returns the activity details
   * 6. If no match is found (free time), returns null
   * 
   * @returns Object with activity description and session name, or null if no current activity
   * 
   * Example:
   * - If it's 9:15 AM (555 minutes), this will find "Calculus formula review"
   *   (which runs from 540 to 565 minutes) and return:
   *   { activity: "Calculus formula review", session: "morning session" }
   * 
   * - If it's 12:00 PM (720 minutes), no activity matches, so it returns null
   */
  const getCurrentActivity = (): { activity: string; session: string } | null => {
    const currentMinutes = getCurrentTimeInMinutes();

    // Loop through each session (Morning, Afternoon, Evening)
    for (const session of schedule) {
      // Loop through each activity in the session
      for (const item of session.items) {
        // Check if current time falls within this activity's time range
        if (currentMinutes >= item.startMinutes && currentMinutes < item.endMinutes) {
          return {
            activity: item.description,
            session: session.name.toLowerCase(),
          };
        }
      }
    }

    // No matching activity found - it's free time
    return null;
  };

  /**
   * Get the current activity (or null if it's free time)
   * This is recalculated every time the component re-renders (every 30 seconds)
   */
  const currentActivity = getCurrentActivity();

  return (
    <div className="w-full min-h-screen relative bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50 flex flex-col">
      {/* Status Bar at the top */}
      <StatusBar />

      {/* Main Content Area */}
      <main className="flex-1 pt-16 px-6 pb-24 overflow-y-auto">
        <div className="max-w-md mx-auto">
          {/* Page Title with Back Button */}
          <div className="flex items-center mb-4">
            <Link href="/home">
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-back"
                aria-label="Back to home"
                className="rounded-full bg-white/50 mr-3"
              >
                <ArrowLeft className="w-5 h-5 text-[#4a90e2]" />
              </Button>
            </Link>
            <h1 className="font-inter font-semibold text-[#4a90e2] text-2xl" data-testid="text-page-title">
              Today's Study Plan
            </h1>
          </div>

          {/* Current Activity Card - Shows ONLY if there's a current activity */}
          {currentActivity && (
            <Card className="mb-6 bg-gradient-to-r from-blue-300 to-blue-200 border-0 shadow-sm" data-testid="card-current-activity">
              <CardContent className="p-4 flex items-center gap-3">
                {/* Spinning loader icon to indicate active status */}
                <Loader2 className="w-6 h-6 text-white animate-spin" />
                <p className="font-inter text-white text-sm leading-relaxed">
                  You are on your {currentActivity.activity.toLowerCase()} of your {currentActivity.session}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Free Time Card - Shows ONLY if there's NO current activity */}
          {!currentActivity && (
            <Card className="mb-6 bg-gradient-to-r from-blue-300 to-blue-200 border-0 shadow-sm" data-testid="card-no-activity">
              <CardContent className="p-4 flex items-center gap-3">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
                <p className="font-inter text-white text-sm leading-relaxed">
                  No scheduled activity at this time. Enjoy your free time!
                </p>
              </CardContent>
            </Card>
          )}

          {/* Full Schedule Display - Shows all sessions and activities */}
          <div className="space-y-6">
            {schedule.map((session, sessionIndex) => (
              <div key={sessionIndex} data-testid={`section-session-${sessionIndex}`}>
                {/* Session Header (e.g., "☀️ Morning Session") */}
                <h2 className="font-inter font-semibold text-black text-base mb-3 flex items-center gap-2">
                  <span>{session.emoji}</span>
                  <span>{session.name}</span>
                </h2>
                
                {/* List of activities in this session */}
                <ul className="space-y-2">
                  {session.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="font-inter text-black text-sm leading-relaxed"
                      data-testid={`item-activity-${sessionIndex}-${itemIndex}`}
                    >
                      {/* Time range in muted color */}
                      <span className="text-muted-foreground">{item.time}-{item.endTime}</span>{" "}
                      {/* Activity description */}
                      <span>{item.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
