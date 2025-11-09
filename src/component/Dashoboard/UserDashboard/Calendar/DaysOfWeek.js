// DaysOfWeek.js
import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
//import './DaysOfWeek.css'; // Ensure you create this CSS file for styling

const DaysOfWeek = ({ daysOfWeek }) => {
  return (
    <div className="days-of-week">
      {daysOfWeek.map(day => (
        <div key={day.format('YYYY-MM-DD')} className="day">
          <div>{day.format('dddd')}</div>
          <div>{day.format('DD.MM.YYYY')}</div>
        </div>
      ))}
    </div>
  );
};

DaysOfWeek.propTypes = {
  daysOfWeek: PropTypes.arrayOf(PropTypes.instanceOf(moment)).isRequired
};

export default DaysOfWeek;
