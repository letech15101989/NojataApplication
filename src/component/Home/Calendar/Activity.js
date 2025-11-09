// Activity.js
import React from 'react';

const Activity = ({ id, date, activity }) => {
  const handleDragStart = (event) => {
    event.dataTransfer.setData('activityId', activity);

  };


  return (
    <li
      className="activity"
      draggable
      onDragStart={handleDragStart}
    >
      {activity}
    </li>
  );
};

export default Activity;
