import React, { useState, useEffect } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css'

const localizer = momentLocalizer(moment);

const EVENT_STATUS_COLORS = {
  1: 'gray',
  2: 'green',
  3: 'yellow',
  4: 'blue',
  5: 'magenta',
};

const UserCalendar = () => {
  const [events, setEvents] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetch('/api/events')
      .then((response) => response.json())
      .then((data) =>
        setEvents(
          data.map((event) => ({
            ...event,
            start: new Date(event.start),
            end: new Date(event.end),
          }))
        )
      );
  }, []);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Add Event</button>
      <div direction="row" mb={4}>
        {Object.entries(EVENT_STATUS_COLORS).map(([status, color]) => (
          <span key={status} colorScheme={color}>{status}</span>
        ))}
      </div>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        eventPropGetter={(event) => ({
          style: {
            backgroundColor: EVENT_STATUS_COLORS[event.status],
          },
        })}
      />
    </div>
  );
};

export default UserCalendar;