import React, { useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useSelector, useDispatch } from 'react-redux';
import { addEvent, selectAllEvents } from '../features/calender/calendarSlice';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const CalendarPage = () => {
  const dispatch = useDispatch();
  const events = useSelector(selectAllEvents);
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && startDate) {
      const newEventDate = new Date(startDate);
      const timezoneOffset = newEventDate.getTimezoneOffset() * 60000;
      const adjustedDate = new Date(newEventDate.getTime() + timezoneOffset);
      
      dispatch(addEvent(title, adjustedDate, adjustedDate));
      setTitle('');
      setStartDate('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Add Event Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Add New Calendar Event</h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-grow w-full">
            <label htmlFor="eventTitle" className="block text-sm font-medium text-gray-700">Event Title</label>
            <input
              type="text"
              id="eventTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="e.g., Fertilize crops"
            />
          </div>
          <div className="flex-grow w-full">
            <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              id="eventDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 w-full md:w-auto shrink-0">
            Add Event
          </button>
        </form>
      </div>

      {/* Calendar Display */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
        />
      </div>
    </div>
  );
};

export default CalendarPage;