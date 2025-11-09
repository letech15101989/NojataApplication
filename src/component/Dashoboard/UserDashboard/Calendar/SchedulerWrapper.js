// Scheduler.js
import React from 'react';
import PropTypes from 'prop-types';
import Shift from './Shift'; // Assuming Shift.js is in the same directory

const SchedulerWrapper = ({ workerNames, daysOfWeek, shifts }) => {
  return (
    <div className="scheduler">
      {workerNames.map((workerName, index) => (
        <div key={index} className="worker-section">
          <div className="worker-name">{workerName}</div>
          <div className="shifts-container">
            {daysOfWeek.map((day, dayIndex) => {
              const shiftForDay = shifts.find(shift => shift.shiftDate === day);

              return (
                <div key={dayIndex} className="day-container">
                  <div className="day">{day}</div>
                  {shiftForDay ? (
                    <input
                      type="text"
                      value={`${shiftForDay.shiftName} - ${shiftForDay.shiftTime}`}
                      readOnly
                    />
                  ) : (
                    <input type="text" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

SchedulerWrapper.propTypes = {
  workerNames: PropTypes.arrayOf(PropTypes.string).isRequired,
  daysOfWeek: PropTypes.arrayOf(PropTypes.string).isRequired,
  shifts: PropTypes.arrayOf(
    PropTypes.shape({
      shiftName: PropTypes.string.isRequired,
      shiftTime: PropTypes.string.isRequired,
      shiftDate: PropTypes.string.isRequired
    })
  ).isRequired
};

export default SchedulerWrapper;
