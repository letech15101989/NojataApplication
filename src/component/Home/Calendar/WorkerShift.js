// WorkerShift.js
import React from 'react';
import Shift from './Shift';

const WorkerShift = ({ worker, daysOfWeek, onDrop }) => {
  const handleDrop = (event, targetShift) => {
    event.preventDefault();
    const activityId = event.dataTransfer.getData('activityId');
    onDrop(activityId, targetShift);
  };

  return (
    <div className="worker-shift">
      <div className="worker-name">{worker.name}</div>
      <div className="shifts">
        {worker.shifts.map(shift => (
          <Shift
            key={shift.date}
            shift={shift}
            daysOfWeek={daysOfWeek}
            onDrop={(event) => handleDrop(event, { workerName: worker.name, date: shift.date })}
          />
        ))}
      </div>
    </div>
  );
};

export default WorkerShift;
