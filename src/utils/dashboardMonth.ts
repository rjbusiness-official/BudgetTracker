import { useEffect, useState } from "react";

export const currentBudgetMonth = (now = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila", year: "numeric", month: "2-digit"
  }).formatToParts(now);
  return parts.find(part => part.type === "year")!.value + "-" + parts.find(part => part.type === "month")!.value;
};

export function useCurrentBudgetMonth() {
  const [month, setMonth] = useState(() => currentBudgetMonth());
  useEffect(() => {
    const refresh = () => setMonth(currentBudgetMonth());
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return month;
}
