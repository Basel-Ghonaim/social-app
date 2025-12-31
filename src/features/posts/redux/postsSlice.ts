import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  LinksInfo,
  MetaInfo,
  Post,
  PostsResponse,
} from "../../../types/postsTypes";
import type { AppError } from "../../../types/errorTypes";

type Status = "idle" | "success" | "loading" | "error";

interface InitialState {
  postsPages: Record<number, Post[]>;
  linksPages: Record<number, LinksInfo>;
  metaPages: Record<number, MetaInfo>;
  statusPages: {
    loading: Status;
    pagenationLoading: Status;
  };
  error: {
    main: AppError | null;
    paginationError: AppError | null;
  };
}

const initialState: InitialState = {
  postsPages: {},
  linksPages: {},
  metaPages: {},

  statusPages: {
    loading: "idle",
    pagenationLoading: "idle",
  },
  error: {
    main: null,
    paginationError: null,
  },
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    getPosts(
      state,
      action: PayloadAction<{ page: number; data: PostsResponse }>
    ) {
      const { page, data } = action.payload;

      state.postsPages[page] = data.data;
      state.linksPages[page] = data.links;
      state.metaPages[page] = data.meta;

      state.statusPages.loading = "success";
      state.statusPages.pagenationLoading = "success";
    },

    startLoading(state, action) {
      const page = action.payload;

      if (page === 1) {
        state.statusPages.loading = "loading";
        state.error.main = null; // reset error
      } else {
        state.statusPages.pagenationLoading = "loading";
        state.error.paginationError = null; // reset error
      }
    },
    setError(state, action: PayloadAction<{ page: number; error: AppError }>) {
      const { page, error } = action.payload;

      if (page === 1) {
        state.statusPages.loading = "error";
        state.error.main = error;
      } else {
        state.statusPages.pagenationLoading = "error";
        state.error.paginationError = error;
      }
    },
    stopLoading(state) {
      state.statusPages.pagenationLoading = "idle";
    },
  },
});

export const postsReducers = postsSlice.reducer;

export const { getPosts, startLoading, setError, stopLoading } =
  postsSlice.actions;
