import React from "react";
import { Link } from "wouter";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ActivityFilterSection } from "./sections/ActivityFilterSection";
import { BottomNavigation } from "@/components/BottomNavigation";
import { StatusBar } from "@/components/StatusBar";

type Subject = "all" | "math" | "english" | "science" | "history";

export const Notifications = (): JSX.Element => {
  const [selectedFilter, setSelectedFilter] = React.useState<Subject>("all");

  // This is set up to show our example notifications
  // obivously it would show actual different notifications and be modifiable.
  
  const activityItems = [
    {
      id: 1,
      sender: "System",
      timestamp: "5d",
      message: "Made a calculus study guide you may like.",
      avatarColor: "#766868",
      avatarFallback: "SY",
      subject: "math" as Subject | undefined,
      link: "study-plan",
    },
    {
      id: 2,
      sender: "System",
      timestamp: "5d",
      message: "Updated your government study guide to better fit.",
      avatarColor: "#766868",
      avatarFallback: "SY",
      subject: "history" as Subject | undefined,
      link: "/study-plan",
    },
    {
      id: 3,
      sender: "System",
      timestamp: "5d",
      message: "Updates to the app UI:",
      avatarColor: "#766868",
      avatarFallback: "SY",
      subject: undefined,
      link: "/update/100241",
    },
    {
      id: 4,
      sender: "Person 1",
      timestamp: "5d",
      message: "Liked your English study guide.",
      avatarColor: "#766868",
      avatarFallback: "P1",
      subject: "english" as Subject | undefined,
      link: "/profile"
    },
    {
      id: 5,
      sender: "Person 2",
      timestamp: "5d",
      message: "Has a similar math study schedule to you.",
      avatarColor: "#766868",
      avatarFallback: "P2",
      subject: "math" as Subject | undefined,
      link: "/study-plan"
    },
    {
      id: 6,
      sender: "System",
      timestamp: "5d",
      message: "Updated your schedule.",
      avatarColor: "#766868",
      avatarFallback: "SY",
      subject: undefined,
      link: "/study-plan",
    },
  ];

  // This is what is actualy used for when you click one of the subjects.
  // If a notification is undefined, it will not show up at all when filtered.

  const filteredItems = selectedFilter === "all" 
    ? activityItems 
    : activityItems.filter(item => item.subject === selectedFilter);

  
  return (
    <div className="bg-white flex flex-col w-full max-w-[375px] mx-auto h-screen relative">
      <StatusBar />

      <header className="flex w-full items-center gap-4 px-4 py-3 bg-transparent flex-shrink-0 mt-11">
        <h1 className="[font-family:'Inter',Helvetica] font-semibold text-black text-xl tracking-[-0.40px] leading-7 whitespace-nowrap">
          Activity
        </h1>
      </header>

      <div className="px-4 pb-3 flex-shrink-0">
        <ActivityFilterSection 
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <Link key={item.id} href={item.link}>
            <article className="flex items-start gap-4 w-full py-3 px-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors" data-testid={`notification-${item.id}`}>
              <Avatar className="w-12 h-12 flex-shrink-0">
                <AvatarFallback
                  className="text-white font-medium"
                  style={{ backgroundColor: item.avatarColor }}
                >
                  {item.avatarFallback}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <div className="flex items-start gap-1">
                  <span className="[font-family:'Inter',Helvetica] font-medium text-black text-sm tracking-[0] leading-5 whitespace-nowrap">
                    {item.sender}
                  </span>
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5">
                    {item.timestamp}
                  </span>
                </div>

                <p className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5">
                  {item.message}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>

      <BottomNavigation />
    </div>
  );
};
