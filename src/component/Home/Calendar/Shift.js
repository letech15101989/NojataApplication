// Shift.js
import React from 'react';

const Shift = ({ shift, daysOfWeek, onDrop }) => {
console.log("shift daysOfWeek:"+daysOfWeek);
  const handleDragOver = (event) => {
  console.log("shift:"+shift.shift);
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    onDrop(event);
  };

  return (
    <div
      className="shift"
      style={{ backgroundColor: shift.color }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {shift.shift ? shift.shift : ''}
    </div>
  );
};

export default Shift;
