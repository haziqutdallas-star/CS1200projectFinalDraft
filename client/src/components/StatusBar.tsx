import { useState, useEffect } from "react";

export function StatusBar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, "0");
    return `${displayHours}:${displayMinutes}`;
  };

  return (
    <div className="absolute top-2 left-0 w-full h-11 flex items-center justify-between px-6 z-50">
      <div className="text-sm font-semibold text-gray-900">
        {formatTime(currentTime)}
      </div>
      <div className="flex items-center gap-1">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M0.666748 2.33333C0.666748 1.78105 1.11446 1.33333 1.66675 1.33333H2.66675C3.21903 1.33333 3.66675 1.78105 3.66675 2.33333V9.66667C3.66675 10.219 3.21903 10.6667 2.66675 10.6667H1.66675C1.11446 10.6667 0.666748 10.219 0.666748 9.66667V2.33333ZM5.66675 0.333333C5.11446 0.333333 4.66675 0.781048 4.66675 1.33333V10.6667C4.66675 11.219 5.11446 11.6667 5.66675 11.6667H6.66675C7.21903 11.6667 7.66675 11.219 7.66675 10.6667V1.33333C7.66675 0.781048 7.21903 0.333333 6.66675 0.333333H5.66675ZM8.66675 2.33333C8.66675 1.78105 9.11446 1.33333 9.66675 1.33333H10.6667C11.219 1.33333 11.6667 1.78105 11.6667 2.33333V9.66667C11.6667 10.219 11.219 10.6667 10.6667 10.6667H9.66675C9.11446 10.6667 8.66675 10.219 8.66675 9.66667V2.33333ZM13.6667 4C13.1145 4 12.6667 4.44772 12.6667 5V10.6667C12.6667 11.219 13.1145 11.6667 13.6667 11.6667H14.6667C15.219 11.6667 15.6667 11.219 15.6667 10.6667V5C15.6667 4.44772 15.219 4 14.6667 4H13.6667Z" fill="black"/>
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M1 2C1 1.44772 1.44772 1 2 1H14C14.5523 1 15 1.44772 15 2V10C15 10.5523 14.5523 11 14 11H2C1.44772 11 1 10.5523 1 10V2ZM5 3H3V9H5V3ZM7 3H9V9H7V3ZM11 3H13V9H11V3Z" fill="black"/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect opacity="0.35" x="0.666748" y="0.333333" width="18" height="11.3333" rx="2.16667" stroke="black"/>
          <path opacity="0.4" d="M19.6667 4V8C20.5727 7.66122 21.1667 6.87313 21.1667 6C21.1667 5.12687 20.5727 4.33878 19.6667 4Z" fill="black"/>
          <rect x="2.66675" y="2.33333" width="14" height="7.33333" rx="1" fill="black"/>
        </svg>
      </div>
    </div>
  );
}
