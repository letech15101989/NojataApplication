// App.js
import React from 'react';
import { DndProvider } from 'react-dnd';

import { HTML5Backend } from 'react-dnd-html5-backend';

import Scheduler from './NewEmployeeScheduler'; // Assuming Scheduler is your main component

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="App">
        <Scheduler />

      </div>
    </DndProvider>
  );
}

export default App;
