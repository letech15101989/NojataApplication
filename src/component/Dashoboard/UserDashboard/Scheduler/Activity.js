import React from 'react';
import PropTypes from 'prop-types';

const Activity = ({ activityName, activityTime, onDragStart }) => {
  return (
    <div
      className="activity"
      draggable
      onDragStart={(e) => onDragStart(e, { activityName, activityTime })}
    >
      {activityName} - {activityTime}
    </div>
  );
};

Activity.propTypes = {
  activityName: PropTypes.string.isRequired,
  activityTime: PropTypes.string.isRequired,
  onDragStart: PropTypes.func.isRequired,
};

export default Activity;
