import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
const initialState = {
  tasks: [],
};
const toDoSlice = createSlice({
  name: "todoslice",
  initialState,
  reducers: {
    addNewTask: (state, action) => {
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { title: action.payload, isDone: false, id: uuidv4() },
        ],
      };
    },
    setDone: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.isdone = !task.isdone;
      }
    },
    setUnDone: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.isdone = false;
      }
    },
    removeItem: (state, action) => {
      return {
        ...state,
        tasks: state.tasks.filter((elt) => elt.id !== action.payload),
      };
    },
    updateTask: (state, action) => {
      return {
        ...state,
        tasks: state.tasks.map((elt) =>
          elt.id === action.payload.id
            ? { ...elt, title: action.payload.title }
            : elt
        ),
      };
    },
  },
});
export const { addNewTask, setDone, removeItem, updateTask, setUnDone } =
  toDoSlice.actions;
export default toDoSlice.reducer;
