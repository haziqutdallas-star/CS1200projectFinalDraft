/**
 * RemindersContext
 * 
 * Provides centralized state management for reminders across the application.
 * Uses localStorage for persistence so reminders survive page refreshes.
 * 
 * Features:
 * - Add, remove, and list reminders
 * - Multi-step form support with draft state
 * - Automatic localStorage synchronization
 * - Shared across Calendar, AddReminder, and RemoveReminder pages
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

/**
 * Reminder Interface
 * Represents a single reminder with all its metadata
 */
export interface Reminder {
  id: string;
  task: string;
  date: number; // Day of the month (1-31)
  month: number; // Month (1-12)
  year: number;
  color: string;
}

/**
 * Draft Reminder Interface
 * Partial reminder used during the multi-step add flow
 * Step 1 fills in task and color
 * Step 2 fills in date/month/year
 */
export interface DraftReminder {
  task: string;
  color: string;
}

interface RemindersContextType {
  reminders: Reminder[];
  draftReminder: DraftReminder | null;
  addReminder: (reminder: Omit<Reminder, "id">) => void;
  removeReminder: (id: string) => void;
  removeMultipleReminders: (ids: string[]) => void;
  setDraftReminder: (draft: DraftReminder | null) => void;
}

const RemindersContext = createContext<RemindersContextType | undefined>(undefined);

const STORAGE_KEY = "studyup_reminders";
const DRAFT_STORAGE_KEY = "studyup_draft_reminder";

/**
 * RemindersProvider Component
 * 
 * Wraps the app and provides reminder state to all children.
 * Automatically loads reminders from localStorage on mount
 * and saves to localStorage whenever reminders change.
 * 
 * Also persists draft reminder state so the multi-step add flow
 * survives page refreshes.
 */
export function RemindersProvider({ children }: { children: ReactNode }) {
  // Initialize reminders from localStorage or start with empty array for new users
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load reminders from localStorage:", error);
    }
    
    // Return empty array for new users
    return [];
  });

  /**
   * Initialize draft reminder from localStorage
   * This allows the multi-step form to survive page refreshes
   */
  const [draftReminder, setDraftReminderState] = useState<DraftReminder | null>(() => {
    try {
      const stored = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load draft reminder from localStorage:", error);
    }
    return null;
  });

  /**
   * Save reminders to localStorage whenever they change
   * This ensures persistence across page refreshes
   */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
    } catch (error) {
      console.error("Failed to save reminders to localStorage:", error);
    }
  }, [reminders]);

  /**
   * Save draft reminder to localStorage whenever it changes
   * This allows the multi-step add flow to survive page refreshes
   */
  useEffect(() => {
    try {
      if (draftReminder) {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftReminder));
      } else {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch (error) {
      console.error("Failed to save draft reminder to localStorage:", error);
    }
  }, [draftReminder]);

  /**
   * setDraftReminder Function
   * Wrapper around setDraftReminderState that handles localStorage persistence
   */
  const setDraftReminder = (draft: DraftReminder | null) => {
    setDraftReminderState(draft);
  };

  /**
   * addReminder Function
   * Adds a new reminder to the list with a generated ID
   */
  const addReminder = (reminder: Omit<Reminder, "id">) => {
    const newReminder: Reminder = {
      ...reminder,
      id: Date.now().toString(), // Simple ID generation
    };
    setReminders((prev) => [...prev, newReminder]);
  };

  /**
   * removeReminder Function
   * Removes a single reminder by ID
   */
  const removeReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  /**
   * removeMultipleReminders Function
   * Removes multiple reminders by their IDs
   * Useful for batch deletion in RemoveReminder page
   */
  const removeMultipleReminders = (ids: string[]) => {
    setReminders((prev) => prev.filter((r) => !ids.includes(r.id)));
  };

  return (
    <RemindersContext.Provider
      value={{
        reminders,
        draftReminder,
        addReminder,
        removeReminder,
        removeMultipleReminders,
        setDraftReminder,
      }}
    >
      {children}
    </RemindersContext.Provider>
  );
}

/**
 * useReminders Hook
 * Custom hook to access reminder state and actions
 * Must be used within a RemindersProvider
 */
export function useReminders() {
  const context = useContext(RemindersContext);
  if (context === undefined) {
    throw new Error("useReminders must be used within a RemindersProvider");
  }
  return context;
}
