import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllProgramsByOrg } from "../../services/programs/fetchAllProgramsByOrg";

export const getAllProgramsByOrg = createAsyncThunk(
  "fetchAllProgramsByOrg/getAllProgramsByOrg",
  async ({ org_id }) => {
    const data = fetchAllProgramsByOrg({ org_id });
    return data;
  }
);

const getAllProgramsByOrgSlice = createSlice({
  name: "fetchAllProgramsByOrg",
  initialState: {
    status: null,
    programs: null,
  },

  extraReducers: {
    [getAllProgramsByOrg.pending]: (state) => {
      state.status = "loading";
    },
    [getAllProgramsByOrg.fulfilled]: (state, { payload }) => {
      state.status = "success";
      state.programs = payload;
    },
    [getAllProgramsByOrg.rejected]: (state) => {
      state.status = "failed";
    },
  },
});


export default getAllProgramsByOrgSlice.reducer;
