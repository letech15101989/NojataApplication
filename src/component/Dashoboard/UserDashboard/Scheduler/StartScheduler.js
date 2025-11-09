import React, { useState } from 'react';
import Scheduler from './Scheduler';
import Activity from './Activity';
import { getDaysOfWeek } from './getDaysOfWeek';
import './App.css';

const workerNames = ['Worker 1', 'Worker 2', 'Worker 3'];
const initialShifts = [
  { shiftName: 'Morning Shift', shiftTime: '8 AM - 12 PM', shiftDate: '2024-07-22', workerName: 'Worker 1' },
  { shiftName: 'Afternoon Shift', shiftTime: '1 PM - 5 PM', shiftDate: '2024-07-23', workerName: 'Worker 2' }
];
const activities = [
  { activityName: 'Morning Shift', activityTime: '8 AM - 12 PM' },
  { activityName: 'Afternoon Shift', activityTime: '1 PM - 5 PM' },
  { activityName: 'Night Shift', activityTime: '6 PM - 10 PM' }
];

const StartScheduler = () => {
  const [selectedWeek, setSelectedWeek] = useState('2024-07-22');
  const [daysOfWeek, setDaysOfWeek] = useState(getDaysOfWeek(selectedWeek));

  const handleWeekChange = (event) => {
    const newWeekStart = event.target.value;
    setSelectedWeek(newWeekStart);
    setDaysOfWeek(getDaysOfWeek(newWeekStart));
  };

  const onDragStart = (e, activity) => {
    e.dataTransfer.setData('activity', JSON.stringify(activity));
  };

  return (
    <div className="App">
      <div className="week-selector">
        <label htmlFor="week-select">Select Week: </label>
        <input
          type="date"
          id="week-select"
          value={selectedWeek}
          onChange={handleWeekChange}
        />
      </div>
      <div className="activity-list">
        {activities.map((activity, index) => (
          <Activity
            key={index}
            activityName={activity.activityName}
            activityTime={activity.activityTime}
            onDragStart={onDragStart}
          />
        ))}
      </div>
      <Scheduler
        workerNames={workerNames}
        daysOfWeek={daysOfWeek}
        initialShifts={initialShifts}
        currentWeek={selectedWeek}
      />
    </div>
  );
};

export default StartScheduler;
