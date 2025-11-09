import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Shift from './Shift';
import './Scheduler.css';

const Scheduler = ({ workerNames, daysOfWeek, initialShifts, currentWeek }) => {
  const [workerShifts, setWorkerShifts] = useState({});

  useEffect(() => {
    const initializeWorkerShifts = () => {
      const storedShifts = JSON.parse(localStorage.getItem('workerShifts')) || {};
      const newWorkerShifts = workerNames.reduce((acc, worker) => {
        acc[worker] = daysOfWeek.reduce((dayAcc, day) => {
          const storedShift = storedShifts[currentWeek]?.[worker]?.[day];
          if (storedShift) {
            dayAcc[day] = storedShift;
          } else {
            const shiftForDay = initialShifts.find(shift => shift.shiftDate === day && shift.workerName === worker);
            dayAcc[day] = shiftForDay ? { ...shiftForDay } : null;
          }
          return dayAcc;
        }, {});
        return acc;
      }, {});
      setWorkerShifts(newWorkerShifts);
    };

    initializeWorkerShifts();
  }, [workerNames, daysOfWeek, initialShifts, currentWeek]);

  const handleDrop = (e, day, workerName) => {
    e.preventDefault();
    const data = JSON.parse(e.dataTransfer.getData('activity'));
    const newShifts = { ...workerShifts };
    console.log("newshift:"+newShifts);
    newShifts[workerName][day] = {
      shiftName: data.activityName,
      shiftTime: data.activityTime,
      shiftDate: day,
      workerName: workerName,
    };
    setWorkerShifts(newShifts);

    // Update local storage
    const storedShifts = JSON.parse(localStorage.getItem('workerShifts')) || {};
    if (!storedShifts[currentWeek]) {
      storedShifts[currentWeek] = {};
    }
    storedShifts[currentWeek][workerName] = {
      ...storedShifts[currentWeek][workerName],
      [day]: newShifts[workerName][day]
    };
    localStorage.setItem('workerShifts', JSON.stringify(storedShifts));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="scheduler">
      {workerNames.map((workerName, index) => (
        <div key={index} className="worker-section">
          <div className="worker-name">{workerName}</div>
          <div className="shifts-container">
            {daysOfWeek.map((day, dayIndex) => {
              const shiftForDay = workerShifts[workerName]?.[day];
              return (
                <div
                  key={dayIndex}
                  className="day-container"
                  onDrop={(e) => handleDrop(e, day, workerName)}
                  onDragOver={handleDragOver}
                >
                  <div className="day">{day}</div>
                  {shiftForDay ? (
                    <Shift
                      shiftName={shiftForDay.shiftName}
                      shiftTime={shiftForDay.shiftTime}
                      shiftDate={shiftForDay.shiftDate}
                      workerName={shiftForDay.workerName}
                    />
                  ) : (
                    <input type="text" id={day} placeholder="Drop activity here" readOnly />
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

Scheduler.propTypes = {
  workerNames: PropTypes.arrayOf(PropTypes.string).isRequired,
  daysOfWeek: PropTypes.arrayOf(PropTypes.string).isRequired,
  initialShifts: PropTypes.arrayOf(
    PropTypes.shape({
      shiftName: PropTypes.string.isRequired,
      shiftTime: PropTypes.string.isRequired,
      shiftDate: PropTypes.string.isRequired,
      workerName: PropTypes.string.isRequired,
    })
  ).isRequired,
  currentWeek: PropTypes.string.isRequired,
};

export default Scheduler;
