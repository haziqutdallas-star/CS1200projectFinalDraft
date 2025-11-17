import React from "react";
import { Button } from "@/components/ui/button";

const filterOptions = [
  { id: "all", label: "All" },
  { id: "math", label: "Math" },
  { id: "english", label: "English" },
  { id: "science", label: "Science" },
  { id: "history", label: "History" },
];

type Subject = "all" | "math" | "english" | "science" | "history";

interface ActivityFilterSectionProps {
  selectedFilter: Subject;
  onFilterChange: (filter: Subject) => void;
}

export const ActivityFilterSection = ({ 
  selectedFilter, 
  onFilterChange 
}: ActivityFilterSectionProps): JSX.Element => {
  return (
    <nav className="flex items-start gap-2 w-full">
      {filterOptions.map((option) => (
        <Button
          key={option.id}
          onClick={() => onFilterChange(option.id as Subject)}
          variant={selectedFilter === option.id ? "default" : "outline"}
          className={`h-auto px-3.5 py-1.5 rounded-[20px] ${
            selectedFilter === option.id
              ? "bg-[#000000e6] text-white hover:bg-[#000000e6]"
              : "bg-white text-black border-[#e6e6e6] hover:bg-white"
          }`}
          data-testid={`filter-${option.id}`}
        >
          <span className="[font-family:'Inter',Helvetica] font-medium text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
            {option.label}
          </span>
        </Button>
      ))}
    </nav>
  );
};
