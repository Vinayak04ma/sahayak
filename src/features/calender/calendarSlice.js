// src/features/calendar/calendarSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  events: [
    {
      id: '1',
      title: 'Plant Tomato Seeds',
      start: new Date(2025, 7, 10).toISOString(), // Dates must be serializable (string)
      end: new Date(2025, 7, 10).toISOString(),
    },
  ],
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    addEvent: {
      reducer(state, action) {
        state.events.push(action.payload);
      },
      prepare(title, start, end) {
        return {
          payload: {
            id: nanoid(),
            title,
            start: start.toISOString(),
            end: end.toISOString(),
          },
        };
      },
    },
  },
});

export const { addEvent } = calendarSlice.actions;
export const selectAllEvents = (state) => state.calendar.events.map(event => ({
    ...event,
    start: new Date(event.start), // Convert back to Date objects for the calendar
    end: new Date(event.end),
}));
export default calendarSlice.reducer;