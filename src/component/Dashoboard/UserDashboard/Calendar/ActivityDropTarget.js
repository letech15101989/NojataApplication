// ActivityDropTarget.js
import React from 'react';
import { useDrop } from 'react-dnd';
import { ActivityTypes } from './constants'; // Import constants

function ActivityDropTarget({ onDrop, targetShift }) {
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: ActivityTypes.ACTIVITY,
    drop: (item) => {
      onDrop(item.id, targetShift);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  return (
    <div ref={drop} className={"activity-drop-target ${isOver && canDrop ? 'hovered' : ''}"}>

    </div>
  );
}

export default ActivityDropTarget;
