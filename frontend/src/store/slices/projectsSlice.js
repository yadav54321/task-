import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

export const fetchProjects = createAsyncThunk(
  "projects/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get("/projects");
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Fetch projects failed" }
      );
    }
  }
);

export const createProject = createAsyncThunk(
  "projects/create",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/projects", payload);
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Create project failed" }
      );
    }
  }
);

const projectsSlice = createSlice({
  name: "projects",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchProjects.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(fetchProjects.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(createProject.fulfilled, (s, a) => {
        s.list.push(a.payload);
      });
  },
});

export default projectsSlice.reducer;
