// App.js or any other parent component
import React from 'react';
import SchedulerSWrappers from './SchedulerWrapper'; // Assuming Scheduler.js is in the same directory
const NewEmployeeScheduler = () => {
const workerNames = ['Worker 1', 'Worker 2'];
const daysOfWeek = [
  '2024-07-22',
  '2024-07-23',
  '2024-07-24',
  '2024-07-25',
  '2024-07-26',
  '2024-07-27',
  '2024-07-28'
];
const shifts = [
  { shiftName: 'Morning Shift', shiftTime: '8 AM - 12 PM', shiftDate: '2024-07-22' },
  { shiftName: 'Afternoon Shift', shiftTime: '1 PM - 5 PM', shiftDate: '2024-07-23' }
];


  return (
    <div className="App">
      <SchedulerSWrappers workerNames={workerNames} daysOfWeek={daysOfWeek} shifts={shifts} />
    </div>
  );
}

export default NewEmployeeScheduler;
