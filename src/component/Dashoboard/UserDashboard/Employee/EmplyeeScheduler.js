import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './MyCalendar.css'; // Import custom styles

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const MyCalendar = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Meeting',
      resourceId: 'room1',
      start: new Date(2024, 4, 6, 10, 0),
      end: new Date(2024, 4, 6, 12, 0),
    },
    {
      id: 2,
      title: 'Coffee break',
      resourceId: 'room2',
      start: new Date(2024, 4, 7, 15, 0),
      end: new Date(2024, 4, 7, 15, 30),
    },
  ]);

  const resources = [
    { id: 'room1', title: 'Room 1' },
    { id: 'room2', title: 'Room 2' },
  ];

  const [tasks, setTasks] = useState([
    { id: 101, title: 'Task 1' },
    { id: 102, title: 'Task 2' },
    { id: 103, title: 'Task 3' },
  ]);

  const handleEventDrop = ({ event, start, end, resourceId }) => {
    const updatedEvent = { ...event, start, end, resourceId };
    const nextEvents = events.map(existingEvent =>
      existingEvent.id === event.id ? updatedEvent : existingEvent
    );
    setEvents(nextEvents);
  };

  const handleTaskDragStart = (task, event) => {
    event.dataTransfer.setData('text/plain', 'task-' + task.id);
  };

  const handleCalendarDrop = ({ start, end }) => {
  /*  const taskId = event.dataTransfer.getData('text/plain').replace('task-', '');
    const task = tasks.find(task => task.id === parseInt(taskId));
    if (task && start && end) {
      const newEvent = {
        id: events.length + 1,
        title: task.title,
        start: start,
        end: end,
        resourceId: 'room1', // Defaulting to 'room1', you can adjust this based on your requirements
      };
      setEvents([...events, newEvent]);
    }*/
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <div className="task-list">
        <h3>Task List</h3>
        {tasks.map(task => (
          <div key={task.id} className="task" draggable onDragStart={(e) => handleTaskDragStart(task, e)}>
            {task.title}
          </div>
        ))}
      </div>
      <div className="my-calendar-container">
        <DnDCalendar
          localizer={localizer}
          events={events}
          resources={resources}
          resourceAccessor="resourceId"
          resourceIdAccessor="id"
          onEventDrop={handleEventDrop}
          views={['month', 'week', 'day', 'agenda']}
          defaultView="week"
          step={60}
          showMultiDayTimes
          defaultDate={new Date(2024, 4, 6)}
          selectable
          onSelectSlot={(slotInfo) => console.log('Slot selected:', slotInfo)}
          className="my-calendar" // Apply custom class
          resizable
          onSelectEvent={(event) => console.log('Event selected:', event)} // Add event selection handler
          onDoubleClickEvent={(event) => console.log('Event double clicked:', event)} // Add event double click handler
          onDropFromOutside={handleCalendarDrop} // Handle dropping task onto calendar from outside
          onDragOver={handleDragOver} // Allow dropping onto calendar
        />
      </div>
    </div>
  );
};

export default MyCalendar;
