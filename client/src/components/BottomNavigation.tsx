/*

this entire script is just to make it easier to import the entire bottom bar
and make it so every wireframe looks similar on the bottom and actually functions
properly.

*/

import { Home, Bell, Calendar, MessageSquare, Globe } from "lucide-react";
import { Link } from "wouter";

const navigationIcons = [
  { icon: Home, href: "/home" },
  { icon: Bell, href: "/notifications" },
  { icon: Calendar, href: "/calendar" },
  { icon: MessageSquare, href: "/askai" },
  { icon: Globe, href: "/community" },
];

export function BottomNavigation() {
  return (
    // this places the icons along the bottom bar with space between them.
    <nav className="fixed bottom-0 left-0 w-full h-[78px] bg-white border-t">
      <div className="flex items-center justify-around h-full px-6">
        {navigationIcons.map((item, index) => (
          <Link key={index} href={item.href}>
            <button
              className="flex items-center justify-center w-10 h-10"
              aria-label={`Navigation ${index + 1}`}
            >
              <item.icon className="w-6 h-6 text-gray-600" />
            </button>
          </Link>
        ))}
        <Link href="/profile">
          <div className="flex items-center justify-center w-10 h-10">
            <div className="w-6 h-6 bg-[#0adcfc] rounded-xl" />
          </div>
        </Link>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-3 w-[134px] h-[5px] bg-black rounded-[100px]" />
    </nav>
  );
}
