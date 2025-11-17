import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const ActivityCellSection = (): JSX.Element => {
  return (
    <article className="flex w-full items-start">
      <div className="flex w-full items-center gap-4 py-3 px-4">
        <Avatar className="h-12 w-12 flex-shrink-0">
          <AvatarFallback className="bg-[#766868]" />
        </Avatar>

        <div className="flex flex-col gap-0.5 flex-1 min-w-0">
          <div className="flex items-start gap-1">
            <span className="font-medium text-black text-sm leading-5 [font-family:'Inter',Helvetica]">
              System
            </span>
            <span className="font-normal text-[#00000080] text-sm leading-5 [font-family:'Inter',Helvetica]">
              5d
            </span>
          </div>

          <p className="font-normal text-[#00000080] text-sm leading-5 [font-family:'Inter',Helvetica]">
            Updated your government study guide to better fit.
          </p>
        </div>
      </div>
    </article>
  );
};
