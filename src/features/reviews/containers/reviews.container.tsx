"use client";
import { ReviewsView } from "../views/reviews.view";
import { ReviewsCalendarView } from "../views/calendar.view";
import { useReviews } from "../hooks/useReviews";
import { useReviewsCalendar } from "../hooks/useReviewsCalendar";
import { useState } from "react";

export default function ReviewsContainer() {
  const [mode, setMode] = useState<"list" | "calendar">("calendar");
  const list = useReviews();
  const cal = useReviewsCalendar();
  if (mode === "calendar") {
    return (
      <div style={{ padding: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 8,
          }}
        >
          <button onClick={() => setMode("list")}>List view</button>
        </div>
        <ReviewsCalendarView
          month={cal.month}
          grid={cal.grid}
          actions={{
            prev: cal.prevMonth,
            next: cal.nextMonth,
            today: cal.todayMonth,
            openDay: (date) => {
              list.filters.setDate(date);
              setMode("list");
            },
          }}
          isDayActive={cal.hasWorkOn}
        />
      </div>
    );
  }
  return (
    <div style={{ padding: 16 }}>
      <div
        style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}
      >
        <button onClick={() => setMode("calendar")}>Calendar view</button>
      </div>
      <ReviewsView {...list} />
    </div>
  );
}
