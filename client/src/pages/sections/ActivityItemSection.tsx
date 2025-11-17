import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const ActivityItemSection = (): JSX.Element => {
  return (
    <section className="flex items-start gap-4 w-full py-3 px-4">
      <Avatar className="w-12 h-12 flex-shrink-0">
        <AvatarFallback className="bg-[#766868]" />
      </Avatar>

      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <div className="flex items-start gap-1">
          <span className="[font-family:'Inter',Helvetica] font-medium text-black text-sm tracking-[0] leading-5 whitespace-nowrap">
            Person 1
          </span>
          <span className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5 ml-auto">
            5d
          </span>
        </div>

        <p className="[font-family:'Inter',Helvetica] font-normal text-[#00000080] text-sm tracking-[0] leading-5">
          Liked your English study guide.
        </p>
      </div>
    </section>
  );
};
