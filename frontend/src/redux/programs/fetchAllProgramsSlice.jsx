import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllPrograms } from "../../services/programs/fetchAllPrograms";

export const getAllPrograms = createAsyncThunk(
  "fetchAllPrograms/getAllPrograms",
  async ({ user_id }) => {
    const data = fetchAllPrograms({ user_id });
    return data;
  }
);

const getAllProgramsSlice = createSlice({
  name: "fetchAllPrograms",
  initialState: {
    status: null,
    programs: null,
  },

  extraReducers: {
    [getAllPrograms.pending]: (state) => {
      state.status = "loading";
    },
    [getAllPrograms.fulfilled]: (state, { payload }) => {
      state.status = "success";
      state.programs = payload;
    },
    [getAllPrograms.rejected]: (state) => {
      state.status = "failed";
    },
  },
});


export default getAllProgramsSlice.reducer;
