// Shift.js
import React from 'react';
import PropTypes from 'prop-types';

const Shift = ({ shiftName, shiftTime, shiftDate, workerName }) => {
  return (
    <div className="shift">
      <p>{workerName}: {shiftName} - {shiftTime}</p>
    </div>
  );
};

Shift.propTypes = {
  shiftName: PropTypes.string.isRequired,
  shiftTime: PropTypes.string.isRequired,
  shiftDate: PropTypes.string.isRequired,
  workerName: PropTypes.string.isRequired,
};

export default Shift;
