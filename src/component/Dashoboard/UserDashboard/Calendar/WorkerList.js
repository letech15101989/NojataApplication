// WorkerList.js
import React from 'react';
import PropTypes from 'prop-types';
import './WorkerList.css'; // Ensure you create this CSS file for styling

const WorkerList = ({ workers }) => {
  if (!workers || workers.length === 0) {
    return <div>No workers available</div>;
  }

  return (
    <div className="worker-list">
      <h2>Workers</h2>
      <ul>
        {workers.map((worker, index) => (
          <li key={index}>{worker.name}</li>
        ))}
      </ul>
    </div>
  );
};

WorkerList.propTypes = {
  workers: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired
    })
  ).isRequired
};

export default WorkerList;
