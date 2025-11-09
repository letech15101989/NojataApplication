import React from 'react';
import { useDrop } from 'react-dnd';
import Item from './Item';

const ItemList = ({ items, setItems }) => {
  const handleDrop = (item) => {
  const updatedItems=[];
    const existingItem = items.find(existing => existing.id === item.id);
    if (existingItem) {
      const confirmOverride = window.confirm(`An item '${item.name}' already exists. Do you want to override it?`);
      if (!confirmOverride) return;
        updatedItems = items.map(existing => existing.id === item.id ? item : existing);
      setItems(updatedItems);
    } else {
      const updatedItems = [...items, item];
      setItems(updatedItems);
    }

    // Simulate storing data in database (local storage)
    localStorage.setItem('calendarItems', JSON.stringify(updatedItems));
  };

  const [, drop] = useDrop({
    accept: 'item',
    drop: (item) => handleDrop(item),
  });

  return (
    <div className="item-list" ref={drop}>
      <h3>Items:</h3>
      {items.map(item => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemList;
