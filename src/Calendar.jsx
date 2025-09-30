import React, { useState } from "react";
import "./Calendar.css"; // for styles

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  function renderDays() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let days = [];

    // Weekday names
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    weekdays.forEach((w, i) => {
      days.push(
        <div key={`w-${i}`} className="day-name">
          {w}
        </div>
      );
    });

    // Empty boxes before 1st day
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(<div key={`e-${i}`}></div>);
    }

    // Days of month
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const today = new Date();
      const isToday =
        d === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();

      days.push(
        <div
          key={d}
          className={`day ${isToday ? "today" : ""}`}
          onClick={() => alert(`You clicked ${d}-${month + 1}-${year}`)}
        >
          {d}
        </div>
      );
    }

    return days;
  }

  function prevMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  }

  function nextMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  }

  return (
    <div className="calendar">
      <div className="header">
        <button onClick={prevMonth}>‹</button>
        <div>
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </div>
        <button onClick={nextMonth}>›</button>
      </div>
      <div className="days">{renderDays()}</div>
    </div>
  );
}
