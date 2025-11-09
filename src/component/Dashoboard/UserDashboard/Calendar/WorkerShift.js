// WorkerShift.js
import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import './NewWorkerShift.css'; // Include your CSS file for styling if necessary

const WorkerShift = ({ day, workers, onDrop }) => {

  const handleDrop = (event, workerName) => {
    event.preventDefault();
    const activityId = event.dataTransfer.getData('activityId');
    onDrop(activityId, { workerName, date: day.format('YYYY-MM-DD') });
  };

  const handleDragStart = (event, activityId) => {
    event.dataTransfer.setData('activityId', activityId);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return (
    <div className="worker-shift" onDrop={(e) => handleDrop(e, null)} onDragOver={handleDragOver}>
      <h3>{day.format('DD.MM.YYYY')}</h3>
      {workers.map(worker => {
        const shift = worker.shifts.find(shift => shift.date === day.format('YYYY-MM-DD')) || {};

        return (
          <div key={worker.name} className="worker">
            <h4>{worker.name}</h4>
            <div
              className="shift"
              style={{ backgroundColor: shift.color }}
              draggable
              onDragStart={(e) => handleDragStart(e, shift.shift)}
            >
              {shift.shift || 'No shift assigned'}
            </div>
          </div>
        );
      })}
    </div>
  );
};

WorkerShift.propTypes = {
  day: PropTypes.instanceOf(moment).isRequired,
  workers: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      shifts: PropTypes.arrayOf(
        PropTypes.shape({
          date: PropTypes.string.isRequired,
          shift: PropTypes.string,
          color: PropTypes.string
        })
      ).isRequired
    })
  ).isRequired,
  onDrop: PropTypes.func.isRequired
};

export default WorkerShift;
