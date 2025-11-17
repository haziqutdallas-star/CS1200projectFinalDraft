import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const ActivityContainerSection = (): JSX.Element => {
  const activityData = {
    title: "System",
    timestamp: "5d",
    description: "Updated your schedule.",
    avatarColor: "#766868",
  };

  return (
    <section className="flex flex-col w-full items-start">
      <article className="flex items-center gap-4 w-full py-3 px-4">
        <Avatar className="w-12 h-12 flex-shrink-0">
          <AvatarFallback
            className="rounded-full"
            style={{ backgroundColor: activityData.avatarColor }}
          />
        </Avatar>

        <div className="flex flex-col gap-0.5 flex-1 min-w-0">
          <div className="flex items-start gap-1">
            <span className="[font-family:'Inter',Helvetica] font-medium text-black text-sm tracking-[0] leading-5 whitespace-nowrap">
              {activityData.title}
            </span>
            <span className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5">
              {activityData.timestamp}
            </span>
          </div>

          <p className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5">
            {activityData.description}
          </p>
        </div>
      </article>
    </section>
  );
};
