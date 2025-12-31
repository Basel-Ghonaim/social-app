import { configureStore } from "@reduxjs/toolkit";
import { postsReducers } from "../features/posts/redux/postsSlice";

export const reduxStore = configureStore({
  reducer: { posts: postsReducers },
});

export type RootState = ReturnType<typeof reduxStore.getState>;
export type AppDispatch = typeof reduxStore.dispatch;
