import React, { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import TaskList from './TaskList';
import TaskModal from './TaskModal';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './Scheduler.css';

const localizer = momentLocalizer(moment);

const Scheduler = () => {
 // const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({});
const [tasks, setTasks] = useState([
      { id: 101, title: 'Task 1' },
      { id: 102, title: 'Task 2' },
      { id: 103, title: 'Task 3' },
    ]);
  useEffect(() => {
    // Fetch tasks from API

    fetchTasks();
  }, []);

  const fetchTasks = async () => {


//    try {
//      const response = await fetch('http://localhost:8080/company/companyView?compId=C1150');
//      const data = await response.json();
//      setTasks(data);
//    } catch (error) {
//      console.error('Error fetching tasks:', error);
//    }
  };

  const handleTaskDrop = ({ task, start, end }) => {
    setModalData({ task, start, end });
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  return (
    <div className="scheduler-container">
      <TaskList tasks={tasks} setSelectedTask={setSelectedTask} />
      <Calendar
        localizer={localizer}
        events={tasks}
        resourceIdAccessor="resourceId"
        resourceTitleAccessor="resourceTitle"
        startAccessor="start"
        endAccessor="end"
        onSelectSlot={(slotInfo) => handleTaskDrop(slotInfo)}
        views={['day']}
        defaultView="day"
        step={60}
        showMultiDayTimes
        defaultDate={new Date()}
        selectable
        className="scheduler-calendar"
      />
      <TaskModal
        show={showModal}
        onHide={handleModalClose}
        task={selectedTask}
        modalData={modalData}
      />
    </div>
  );
};

export default Scheduler;
