import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Card, ListGroup, Col, Row } from 'react-bootstrap';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const HolidayLeaveTracker = () => {
  const [holidays, setHolidays] = useState([]);
  const [userLeaves, setUserLeaves] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [leaveDate, setLeaveDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveType, setLeaveType] = useState('');

  const leaveTypes = ['Earned Leave', 'Casual Leave', 'Sick Leave'];

  const user = {
    name: 'John Doe',
    leaveBalances: {
      earnedLeave: 10,
      casualLeave: 5,
      sickLeave: 8
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const fetchHolidays = async () => {
    const apiKey = 'eBCMyAV0wkB9ISXPQqgpxhsxdZhOD58v'; // Replace with your actual API key
    const year = 2024;
    const country = 'FI';

    try {
      const response = await fetch('https://calendarific.com/api/v2/holidays?api_key=eBCMyAV0wkB9ISXPQqgpxhsxdZhOD58v&country=FI&year=2024');
      const data = await response.json();

      setHolidays(data.response.holidays.map(holiday => ({
        title: holiday.name,
        start: new Date(holiday.date.iso),
        end: new Date(holiday.date.iso),
        allDay: true,
        type: 'holiday'
      })));
    } catch (error) {
      console.error('Error fetching holidays:', error);
    }
  };

  const handleSelectSlot = ({ start }) => {
    setSelectedEvent(null);
    setLeaveDate(moment(start).format('YYYY-MM-DD'));
    setLeaveReason('');
    setLeaveType('');
    setShowModal(true);
  };

  const handleSelectEvent = (event) => {
    if (event.type === 'leave') {
      setSelectedEvent(event);
      setLeaveDate(moment(event.start).format('YYYY-MM-DD'));
      setLeaveReason(event.title);
      setLeaveType(event.leaveType);
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setLeaveDate('');
    setLeaveReason('');
    setLeaveType('');
    setSelectedEvent(null);
  };

  const handleSaveLeave = () => {
    const newLeave = {
      title: leaveReason,
      start: new Date(leaveDate),
      end: new Date(leaveDate),
      allDay: true,
      type: 'leave',
      leaveType
    };

    if (selectedEvent) {
      setUserLeaves(userLeaves.map(leave => (leave === selectedEvent ? newLeave : leave)));
    } else {
      setUserLeaves([...userLeaves, newLeave]);
    }

    handleModalClose();
  };

  const handleDeleteLeave = () => {
    if (selectedEvent) {
      setUserLeaves(userLeaves.filter(leave => leave !== selectedEvent));
      handleModalClose();
    }
  };

  const events = [...holidays, ...userLeaves];

  const eventStyleGetter = (event) => {
    let backgroundColor = event.type === 'holiday' ? '#FF6347' : '#32CD32';
    let style = {
      backgroundColor,
      borderRadius: '0px',
      opacity: 0.8,
      color: 'white',
      border: '0px',
      display: 'block'
    };
    return {
      style
    };
  };

  return (
    <div className="container">
      <Row>
        <Col md={9}>
          <h1 className="mt-4"></h1>
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500 }}
            selectable
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            eventPropGetter={eventStyleGetter}
          />
        </Col>
        <Col md={3}>
          <Card className="mb-4">
            <Card.Header>Leave Balances</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>Earned Leave: {user.leaveBalances.earnedLeave}</ListGroup.Item>
              <ListGroup.Item>Casual Leave: {user.leaveBalances.casualLeave}</ListGroup.Item>
              <ListGroup.Item>Sick Leave: {user.leaveBalances.sickLeave}</ListGroup.Item>
            </ListGroup>
          </Card>

          <Card>
            <Card.Header>Public Holidays</Card.Header>
            <ListGroup variant="flush">
              {holidays.map(holiday => (
                <ListGroup.Item key={holiday.title}>{holiday.title}</ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedEvent ? 'Edit Leave' : 'Add Leave'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="leaveDate">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={leaveDate}
                onChange={(e) => setLeaveDate(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group controlId="leaveReason">
              <Form.Label>Reason</Form.Label>
              <Form.Control
                type="text"
                value={leaveReason}
                onChange={(e) => setLeaveReason(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group controlId="leaveType">
              <Form.Label>Leave Type</Form.Label>
              <Form.Control
                as="select"
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
                required
              >
                <option value="">Select Leave Type</option>
                {leaveTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </Form.Control>
            </Form.Group>
            <Button variant="primary" onClick={handleSaveLeave} className="mt-3">
              Save Leave
            </Button>
            {selectedEvent && (
              <Button variant="danger" onClick={handleDeleteLeave} className="mt-3 ml-2">
                Delete Leave
              </Button>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default HolidayLeaveTracker;
