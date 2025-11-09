// src/utils/getDaysOfWeek.js
export const getDaysOfWeek = (startDate) => {
  const daysOfWeek = [];
  const start = new Date(startDate);
  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    daysOfWeek.push(date.toISOString().split('T')[0]);
  }
  return daysOfWeek;
};
