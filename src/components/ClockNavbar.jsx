import { useEffect, useState } from "react";

export default function ClockNavbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-sm font-mono p-2 rounded-2xl bg-gray-300 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
      {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
    </span>
  );
}
