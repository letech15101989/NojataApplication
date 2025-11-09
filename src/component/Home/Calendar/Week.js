import React from 'react';
import ItemList from './ItemList';

const Week = ({ week, items, setItems }) => {
  return (
    <div className="week">
      <h2>{week}</h2>
      <div className="week-content">
        <ItemList items={items} setItems={setItems} />
      </div>
    </div>
  );
};

export default Week;
