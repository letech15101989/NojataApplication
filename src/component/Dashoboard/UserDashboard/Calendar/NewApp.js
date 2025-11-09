import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend} from 'react-dnd-html5-backend';
import './NewApp.css';
import WeeklyCalendar from './WeeklyCalendar';
import MonthlyCalendar from './MonthlyCalendar';

function App() {
  return (
    <div className="App">
      <h1>Calendar with Items</h1>
      <div className="calendar-container">
        <DndProvider backend={HTML5Backend}>
          <WeeklyCalendar />
          <MonthlyCalendar />
        </DndProvider>
      </div>
    </div>
  );
}

export default App;
