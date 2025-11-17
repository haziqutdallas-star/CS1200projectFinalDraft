import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const ActivityListSection = (): JSX.Element => {
  const activityItems = [
    {
      id: 1,
      sender: "System",
      timestamp: "5d",
      message: "Made a calculus study guide you may like.",
      avatarColor: "#766868",
      avatarFallback: "SY",
    },
  ];

  return (
    <section className="flex flex-col w-full items-start">
      {activityItems.map((item) => (
        <article key={item.id} className="relative w-full py-3">
          <div className="flex items-start gap-4 px-4">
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
          </div>
        </article>
      ))}
    </section>
  );
};
