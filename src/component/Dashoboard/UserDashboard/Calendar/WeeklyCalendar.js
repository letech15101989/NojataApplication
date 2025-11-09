import React from 'react';
import Week from './Week';

const WeeklyCalendar = ({ weeklyItems, setWeeklyItems }) => {
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4']; // Dummy weeks

  return (
    <div className="calendar">
      {weeks.map((week, index) => (
        <Week
          key={index}
          week={week}
          items={weeklyItems[week] || []}
          setItems={newItems => setWeeklyItems({ ...weeklyItems, [week]: newItems })}
        />
      ))}
    </div>
  );
};

export default WeeklyCalendar;
