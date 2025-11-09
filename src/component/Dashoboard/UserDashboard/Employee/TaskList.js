import React from 'react';
import { Card } from 'react-bootstrap';

const TaskList = ({ tasks, setSelectedTask }) => {
  return (
    <div className="task-list">
      <h2>Task List</h2>
      {tasks.map(task => (
        <Card
          key={task.id}
          className="task-card"
          draggable
          onDragStart={() => setSelectedTask(task)}
        >
          <Card.Body>
            <Card.Title>{task.title}</Card.Title>
            <Card.Text>
              Start: {task.start}<br />
              End: {task.end}
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default TaskList;
