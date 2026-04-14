import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";

const columnOrder = ["todo", "doing", "done"];

const fakeApiLoad = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: nanoid(), title: "Design app layout", status: "todo" },
        { id: nanoid(), title: "Create Redux slice", status: "doing" },
        { id: nanoid(), title: "Deploy project", status: "done" },
      ]);
    }, 700);
  });

export const fetchSeedTasks = createAsyncThunk("board/fetchSeedTasks", async () => {
  const response = await fakeApiLoad();
  return response;
});

const boardSlice = createSlice({
  name: "board",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare(title) {
        return {
          payload: {
            id: nanoid(),
            title,
            status: "todo",
          },
        };
      },
    },
    moveTask(state, action) {
      const task = state.items.find((item) => item.id === action.payload.id);
      if (!task) return;
      const currentIndex = columnOrder.indexOf(task.status);
      const nextIndex = currentIndex + action.payload.direction;
      if (nextIndex >= 0 && nextIndex < columnOrder.length) {
        task.status = columnOrder[nextIndex];
      }
    },
    removeTask(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSeedTasks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSeedTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        if (state.items.length === 0) {
          state.items = action.payload;
        }
      })
      .addCase(fetchSeedTasks.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { addTask, moveTask, removeTask } = boardSlice.actions;
export default boardSlice.reducer;
