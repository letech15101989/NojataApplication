import React, { useState } from 'react';
//import './App.css'; // Assuming you have CSS for styling

const Test = () => {
  // State variables
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [week, setWeek] = useState('');
  const [resources, setResources] = useState(Array(7).fill(''));
  const [activities, setActivities] = useState([
    { id: 1, name: 'Activity 1' },
    { id: 2, name: 'Activity 2' },
    { id: 3, name: 'Activity 3' },
    // Add more activities as needed
  ]);

  // Handler for drag and drop
  const handleDrop = (activityId, index) => {
    const updatedResources = [...resources];
    updatedResources[index] = activities.find(activity => activity.id === activityId).name;
    setResources(updatedResources);
  };

  // Years, Months, Weeks data (can be dynamic or static)
  const years = ['2022', '2023', '2024'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

  return (
    <div className="App">
      <h1>Resource Planning</h1>
      <div>
        <label>Select Year:</label>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">Select Year</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <div>
        <label>Select Month:</label>
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="">Select Month</option>
          {months.map((m, index) => <option key={index} value={m}>{m}</option>)}
        </select>
      </div>
      <div>
        <label>Select Week:</label>
        <select value={week} onChange={(e) => setWeek(e.target.value)}>
          <option value="">Select Week</option>
          {weeks.map((w, index) => <option key={index} value={w}>{w}</option>)}
        </select>
      </div>
      <div>
        <h3>Week {week} Resources</h3>
        {resources.map((resource, index) => (
          <div key={index}>
            <label>Resource {index + 1}:</label>
            <input type="text" value={resource} readOnly />
          </div>
        ))}
      </div>
      <div>
        <h3>Available Activities</h3>
        {activities.map((activity) => (
          <Activity key={activity.id} activity={activity} onDrop={() => handleDrop(activity.id, resources.findIndex(res => res === ''))} />
        ))}
      </div>
    </div>
  );
};

const Activity = ({ activity, onDrop }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('activityId', activity.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    onDrop();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="activity-item"
    >
      {activity.name}
    </div>
  );
};

export default Test;
