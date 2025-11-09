// App.js
import React, { useState, useRef } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, Form } from 'react-bootstrap';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const localizer = momentLocalizer(moment);

const activitiesFromDB = [
  { id: 1, name: 'Meeting' },
  { id: 2, name: 'Development' },
  { id: 3, name: 'Testing' },
];

const Activity = ({ activity }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'activity',
    item: { ...activity },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div ref={drag} style={{ opacity: isDragging ? 0.5 : 1, marginBottom: '8px', cursor: 'move' }}>
      {activity.name}
    </div>
  );
};

const EventComponent = ({ event, handleEventClick }) => (
  <div onClick={() => handleEventClick(event)}>
    {event.title}
    <br />
    {event.start.toLocaleTimeString()} - {event.end.toLocaleTimeString()}
  </div>
);

const EmployeeScheduler = () => {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const calendarRef = useRef(null);

  const convertPositionToDate = (x, y) => {
    const calendarElement = calendarRef.current;
    const rect = calendarElement.getBoundingClientRect();
    const calendarTop = rect.top + window.scrollY;
    const calendarLeft = rect.left + window.scrollX;
    const slotWidth = rect.width / 7; // Assuming 7 days a week
    const slotHeight = rect.height / 24; // Assuming 24 hours in a day

    const dayIndex = Math.floor((x - calendarLeft) / slotWidth);
    const hourIndex = Math.floor((y - calendarTop) / slotHeight);

    const date = moment().startOf('week').add(dayIndex, 'days').add(hourIndex, 'hours').toDate();
    return date;
  };

  const handleDrop = (item, monitor) => {
    const offset = monitor.getClientOffset();
    if (!offset) return;
    const date = convertPositionToDate(offset.x, offset.y);
    setCurrentEvent({ ...item, start: date, end: new Date(date.getTime() + 30 * 60 * 1000) });
    setStartTime(moment(date).format('HH:mm'));
    setEndTime(moment(date).add(30, 'minutes').format('HH:mm'));
    setShowModal(true);
  };

  const handleSaveEvent = () => {
    const newEvent = {
      ...currentEvent,
      start: new Date(currentEvent.start.setHours(...startTime.split(':'))),
      end: new Date(currentEvent.end.setHours(...endTime.split(':'))),
      title: currentEvent.name,
    };
    setEvents([...events, newEvent]);
    setShowModal(false);
  };

  const handleEventClick = (event) => {
    setCurrentEvent(event);
    setStartTime(moment(event.start).format('HH:mm'));
    setEndTime(moment(event.end).format('HH:mm'));
    setShowModal(true);
  };

  const handleDeleteEvent = () => {
    setEvents(events.filter((event) => event !== currentEvent));
    setShowModal(false);
  };

  const CustomCalendar = ({ children }) => {
    const [, drop] = useDrop(() => ({
      accept: 'activity',
      drop: (item, monitor) => handleDrop(item, monitor),
    }));

    return <div ref={drop}>{children}</div>;
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="container">
        <h1>Employee Scheduler</h1>
        <div className="d-flex">
          <div>
            <h3>Activities</h3>
            {activitiesFromDB.map((activity) => (
              <Activity key={activity.id} activity={activity} />
            ))}
          </div>
          <div style={{ flex: 1, marginLeft: '20px' }}>
            <CustomCalendar>
              <Calendar
                ref={calendarRef}
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 500 }}
                components={{
                  event: (props) => <EventComponent {...props} handleEventClick={handleEventClick} />,
                }}
              />
            </CustomCalendar>
          </div>
        </div>
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>{currentEvent ? currentEvent.name : 'New Event'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group>
                <Form.Label>Start Time</Form.Label>
                <Form.Control
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>End Time</Form.Label>
                <Form.Control
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="danger" onClick={handleDeleteEvent}>
              Delete
            </Button>
            <Button variant="primary" onClick={handleSaveEvent}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </DndProvider>
  );
};

export default EmployeeScheduler;
