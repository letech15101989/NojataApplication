// Scheduler.js
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import Activity from './Activity';
import WorkerShift from './WorkerShift';
import './Scheduler.css';
import { ActivityTypes } from './constants'; // Import ActivityTypes from constants

const activitiesData = [
  { id: 1, date: '2023-02-16', activity: 'Meeting' },
  { id: 2, date: '2023-02-18', activity: 'Training' },
  { id: 3, date: '2023-02-19', activity: 'Holiday' }
];

const initialWorkersData = [
  {
    name: 'Worker 1',
    shifts: [
      { date: '2023-02-15', shift: '7:00 - 16:15', color: 'yellow' },
      { date: '2023-02-16', shift: '', color: 'gray' },
      { date: '2023-02-17', shift: '', color: 'blue' },
      { date: '2023-02-18', shift: '', color: 'green' },
      { date: '2023-02-19', shift: '', color: 'yellow' },
      { date: '2023-02-20', shift: '', color: 'purple' },
       { date: '2023-02-20', shift: '', color: 'purple' }
    ]
  },
  {
    name: 'Worker 2',
    shifts: [
      { date: '2023-02-15', shift: '', color: '' },
      { date: '2023-02-16', shift: '', color: '' },
      { date: '2023-02-17', shift: '', color: '' },
      { date: '2023-02-18', shift: '', color: '' },
      { date: '2023-02-19', shift: '', color: '' },
      { date: '2023-02-20', shift: '', color: '' },
      { date: '2023-02-20', shift: '', color: '' }
    ]
  }
];

function Scheduler() {
  const [activities, setActivities] = useState(activitiesData);
  const [workers, setWorkers] = useState(initialWorkersData);
  const [year, setYear] = useState(2023);
  const [month, setMonth] = useState(2);
  const [week, setWeek] = useState(7);
  const [daysOfWeek, setDaysOfWeek] = useState([]);
 const [aktivities, setAktivities] = useState([]);
  const calculateWeek = (year, month) => {
    const startOfMonth = moment().year(year).month(month - 1).startOf('month');
    return startOfMonth.week();
  };

   useEffect(() => {
      fetchData();

    }, []);

   const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8080/company/aktivity');
        if (!response.ok) {
          throw new Error('Failed to fetch company data');
        }
        const data = await response.json();
        setAktivities(data);
      //      setActivities(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

  useEffect(() => {
    const startOfWeek = moment().year(year).month(month - 1).week(week).startOf('week');
    const days = Array.from({ length: 7 }, (_, i) => startOfWeek.clone().add(i, 'days'));
    setDaysOfWeek(days);
    updateMonthBasedOnWeek(startOfWeek);
  }, [year, week]);

  useEffect(() => {
    const calculatedWeek = calculateWeek(year, month);
    if (week !== calculatedWeek) {
      setWeek(calculatedWeek);
    }
    const startOfWeek = moment().year(year).month(month - 1).week(week).startOf('week');
    const days = Array.from({ length: 7 }, (_, i) => startOfWeek.clone().add(i, 'days'));
    setDaysOfWeek(days);
  }, [year, month]);

  const updateMonthBasedOnWeek = (startOfWeek) => {
    const startMonth = startOfWeek.month() + 1; // month is 0-indexed
    const endMonth = startOfWeek.clone().endOf('week').month() + 1;
    if (startMonth !== endMonth) {
      setMonth(endMonth);
    } else {
      setMonth(startMonth);
    }
  };

  const handleYearChange = (e) => {
    const newYear = Number(e.target.value);
    setYear(newYear);
  };

  const handleMonthChange = (e) => {
    let newMonth = Number(e.target.value);
    if (newMonth < 1) newMonth = 1;
    if (newMonth > 12) newMonth = 12;
    setMonth(newMonth);
  };

  const handleWeekChange = (e) => {
    let newWeek = Number(e.target.value);
    if (newWeek < 1) newWeek = 1;
    if (newWeek > 52) newWeek = 52; // Assuming max week number is 52 for simplicity
    setWeek(newWeek);
  };

 /* const handleDrop = (activityId,  targetShift) => {
    console.log("Dropped Activity ID:", activityId, "into Worker:", targetShift.workerName, "on Date:", targetShift.date);

    const updatedWorkers = workers.map(worker => {
    console.log("targetShift.workerName :"+targetShift.workerName);

      console.log("worker.name.workerName :"+worker.name);
      if (worker.name === targetShift.workerName) {
       console.log("targetShift. targetShift.date :"+ targetShift.date);
        const updatedShifts = worker.shifts.map(shift => {
          if (shift.date === targetShift.date) {
           console.log("targetShift. targetShift.date :"+ targetShift.date);
            const activity = activities.find(activity => activity.id === activityId);
            return { ...shift, shift: activityId };
          }
          return shift;
        });
        return { ...worker, shifts: updatedShifts };
      }
      return worker;
    });

    setWorkers(updatedWorkers);
  };*/


/*
const handleDrop = (activityId, targetShift) => {
  console.log("Dropped Activity ID:", activityId, "into Worker:", targetShift.workerName, "on Date:", targetShift.date);

  const updatedWorkers = workers.map(worker => {
    if (worker.name === targetShift.workerName) {
      const updatedShifts = worker.shifts.map(shift => {
        // Convert shift.date to Moment.js object for comparison
        const shiftDate = moment(shift.date, 'YYYY-MM-DD');
        const targetDate = moment(targetShift.date, 'YYYY-MM-DD');

        // Check if the shift date matches the current week's date context
        const currentDate = daysOfWeek.find(day => moment(day).isSame(targetDate, 'day'));
        console.log("current date :"+currentDate);
        if (currentDate) {
          // Find the activity object with the matching activityId
          const activity = activities.find(activity => activity.id === activityId);
          // Update the shift with the new activityId
          return { ...shift, shift: activityId };
        }
        return shift;
      });
      return { ...worker, shifts: updatedShifts };
    }
    return worker;
  });

  setWorkers(updatedWorkers);
};
*/
/*

  const handleDrop = (activityId, targetShift) => {
    console.log("Dropped Activity ID:", activityId, "into Worker:", targetShift.workerName, "on Date:", targetShift.date);

    const updatedWorkers = workers.map(worker => {
      if (worker.name === targetShift.workerName) {
        const updatedShifts = worker.shifts.map(shift => {
          // Convert shift.date to Moment.js object for comparison
          const shiftDate = moment(shift.date, 'YYYY-MM-DD');
          const targetDate = moment(targetShift.date, 'YYYY-MM-DD');
         console.log("shiftDate :"+shiftDate);
         console.log("targetShift.date :"+targetShift.date);

          // Check if the shift date matches the current week's date context
      const formattedDates = daysOfWeek.map(day => day.format('YYYY-MM-DD'));
      const currentDate =false;
      formattedDates.forEach((data)=>{
console.log("out loop:"+(targetShift.date  ===  data));
      if ( targetShift.date  ===  data){
      console.log("inside :"+data);
       currentDate = true;
      }
});

      console.log("formatteddates"+formattedDates);
       //   const currentDate =   formattedDates[targetShift.date];  //daysOfWeek.find(day => moment(day.format('YYYY-MM-DD')).isSame(targetDate, 'day'));
          console.log("currentDate :"+currentDate);

          if (currentDate) {
            // Find the activity object with the matching activityId
            const activity = activities.find(activity => activity.name === activityId);
            // Update the shift with the new activityId
            return { ...shift, shift: activityId };
          }
          return shift;
        });
        return { ...worker, shifts: updatedShifts };
      }
      return worker;
    });

    setWorkers(updatedWorkers);
  };
*/


  const handleDrop = (activityId, targetShift, calendarDropDate) => {
    console.log("Dropped Activity ID:", activityId, "into Worker:", targetShift.workerName, "on Date:", targetShift.date);
 console.log("handle drop calendarDropDate:"+calendarDropDate);
    const updatedWorkers = workers.map(worker => {
      if (worker.name === targetShift.workerName) {
        const updatedShifts = worker.shifts.map(shift => {
          // Convert shift.date to Moment.js object for comparison
          const shiftDate = moment(shift.date, 'YYYY-MM-DD');
          const targetDate = moment(targetShift.date, 'YYYY-MM-DD');

          // Compare using isSame() to check if they represent the same date
          if (shiftDate.isSame(targetDate, 'day')) {
            const activity = activities.find(activity => activity.id === activityId);
            return { ...shift, shift: activityId };
          }
          return shift;
        });
        return { ...worker, shifts: updatedShifts };
      }
      return worker;
    });

    setWorkers(updatedWorkers);
  };


  return (
<section id="services" >
    <div className="scheduler">
      <div className="calendar-container">

        <div className="calendar">
          <div className="days">
            <div className="controls">
                <div>
                  <label>Year</label>
                  <input type="number" value={year} onChange={handleYearChange} />
                </div>
                <div>
                  <label>Month</label>
                  <input type="number" value={month} onChange={handleMonthChange} />
                </div>
                <div>
                  <label>Week</label>
                  <input type="number" value={week} onChange={handleWeekChange} />
                </div>
              </div>
            {daysOfWeek.map(day => (
              <div
                key={day.format('YYYY-MM-DD')}
                className={'day ${day.day() === 7 || day.day() === 0 ? "disabled" : ""}'}
              >
                <div>{day.format('dddd')}</div>
                <div>{day.format('DD.MM.YYYY')}</div>
              </div>
            ))}
          </div>
          {workers.map(worker => (
            <WorkerShift key={worker.name} worker={worker} daysOfWeek={daysOfWeek} onDrop={handleDrop} />
          ))}
        </div>
        <div className="activities card">
          <h2 className="card-header">Activities</h2>
          <ul className="p-3">
            {activities.map(activity => (
              <Activity key={activity.id} id={activity.id} date={activity.date} activity={activity.activity} />
            ))}
          </ul>
        </div>
      </div>
    </div>
</section>
  );
}

export default Scheduler;
