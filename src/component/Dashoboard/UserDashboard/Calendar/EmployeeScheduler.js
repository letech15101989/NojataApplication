// src/components/EmployeeScheduler.js

import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const localizer = momentLocalizer(moment);

const initialEmployees = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  // Add more employees as needed
];

const initialEvents = [
  // Example of initial events
];

const Employee = ({ employee }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'EMPLOYEE',
    item: { id: employee.id, name: employee.name },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div ref={drag} style={{ opacity: isDragging ? 0.5 : 1 }} className="employee">
      {employee.name}
    </div>
  );
};

const EmployeeScheduler = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [events, setEvents] = useState(initialEvents);

  const moveEvent = ({ event, start, end }) => {
    const updatedEvent = { ...event, start, end };
    const nextEvents = events.map(existingEvent =>
      existingEvent.id === event.id ? updatedEvent : existingEvent
    );
    setEvents(nextEvents);
  };

  const onDropFromOutside = ({ start, end, allDay }) => {
//    const id = events.length + 1;
//    const newEvent = {
//      id,
//      title: "New Event",
//      start,
//      end,
//      allDay,
//    };
//    setEvents([...events, newEvent]);
  };

  const handleSelectSlot = ({ start, end }) => {
    const title = window.prompt('New Event name');
    if (title) {
      setEvents([
        ...events,
        {
          start,
          end,
          title,
        },
      ]);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="scheduler">
        <div className="employee-list">
          {employees.map((employee) => (
            <Employee key={employee.id} employee={employee} />
          ))}
        </div>
        <div className="calendar">
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            defaultView="week"
            style={{ height: 500 }}
            onEventDrop={moveEvent}
            onDropFromOutside={onDropFromOutside}
            onSelectSlot={handleSelectSlot}
            selectable
            resizable
            dragFromOutsideItem={() => {
              return { title: 'New Event' };
            }}
          />
        </div>
      </div>
    </DndProvider>
  );
};

export default EmployeeScheduler;
