import React from 'react';
import ItemList from './ItemList';

const Month = ({ month, items, setItems }) => {
  return (
    <div className="month">
      <h2>{month}</h2>
      <div className="month-content">
        <ItemList items={items} setItems={setItems} />
      </div>
    </div>
  );
};

export default Month;
