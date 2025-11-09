import React from 'react';
import Month from './Month';

const MonthlyCalendar = ({ monthlyItems, setMonthlyItems }) => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; // Dummy months

  return (
    <div className="calendar">
      {months.map((month, index) => (
        <Month
          key={index}
          month={month}
          items={monthlyItems[month] || []}
          setItems={newItems => setMonthlyItems({ ...monthlyItems, [month]: newItems })}
        />
      ))}
    </div>
  );
};

export default MonthlyCalendar;
