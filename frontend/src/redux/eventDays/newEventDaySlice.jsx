import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const createEvent = createAsyncThunk(
  "newEvent/createEventDay",
  async ({ event_id, days }) => {
    const data = newEvent({
      event_id,
      days,
    });
    return data;
  }
);

const newEventDaySlice = createSlice({
  name: "newEvent",
  initialState: { eventDay: null, status: null },

  extraReducers: {
    [createEvent.pending]: (state, action) => {
      state.status = "loading...";
    },
    [createEvent.fulfilled]: (state, action) => {
      state.status = "success";
      state.eventDay = action.payload;
    },
    [createEvent.rejected]: (state, action) => {
      state.status = "failed";
    },
  },
});

export default newEventDaySlice.reducer;
