import { configureStore } from "@reduxjs/toolkit";
import toDoReducer from "./toDoSlice";
import { composeWithDevTools } from "@redux-devtools/extension";
const store = configureStore(
  {
    reducer: {
      toDoReducer,
    },
  },
  composeWithDevTools()
);

export default store;
