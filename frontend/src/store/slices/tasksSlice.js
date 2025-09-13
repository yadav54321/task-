import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (projectId, { rejectWithValue }) => {
    try {
      const { data } = await API.get(`/tasks/project/${projectId}`);
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Fetch tasks failed" }
      );
    }
  }
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/tasks", payload);
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Create task failed" }
      );
    }
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const { data } = await API.put(`/tasks/${id}`, updates);
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Update task failed" }
      );
    }
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/tasks/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data || { message: "Delete task failed" }
      );
    }
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(fetchTasks.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(createTask.fulfilled, (s, a) => {
        s.list.push(a.payload);
      })
      .addCase(updateTask.fulfilled, (s, a) => {
        const idx = s.list.findIndex((t) => t._id === a.payload._id);
        if (idx >= 0) s.list[idx] = a.payload;
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.list = s.list.filter((t) => t._id !== a.payload);
      });
  },
});

export default tasksSlice.reducer;
