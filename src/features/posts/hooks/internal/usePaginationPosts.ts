import { useCallback, useEffect, useState } from "react";
import { fetchPosts } from "../../services/postsService";
import { useAppDispatch } from "../../../../store/reduxHooks";
import {
  getPosts,
  setError,
  startLoading,
  stopLoading,
} from "../../redux/postsSlice";
import type { Post } from "../../../../types/postsTypes";
import { centralErrorHandler } from "../../../../common/error/centralErrorHandler";
import { getPostsError } from "../../error/getPostsError";

export function usePaginationPosts(currentPage: number, posts: Post[]) {
  // redux hooks
  const dispatch = useAppDispatch();

  // previous current page state
  const [prevCurrentPage, setPrevCurrentPage] = useState<number>(1);

  const loadPosts = useCallback(
    async (signal: AbortSignal, page: number) => {
      try {
        dispatch(startLoading(page)); // convert status to loading
        const postsData = await fetchPosts(page, signal);
        // last current page to keep prev data
        setPrevCurrentPage(postsData.meta.current_page);
        // We check if the data is empty and then return a message to the user.
        if (postsData.data.length === 0) {
          dispatch(
            setError({
              page: page,
              error: { type: "not_found", message: "no Posts", status: 404 },
            })
          );
          return;
        }
        // We storage data in redux
        dispatch(getPosts({ page: page, data: postsData }));
      } catch (error) {
        // global errors
        const globalError = centralErrorHandler(error);
        if (globalError) {
          if (globalError.type === "canceled") {
            dispatch(stopLoading());
            return;
          }
          dispatch(setError({ page: page, error: globalError }));
          return;
        }

        // posts errors
        const postsError = getPostsError(error);
        if (postsError) {
          dispatch(setError({ page: page, error: postsError }));
          return;
        }
      }
    },
    [dispatch]
  );

  useEffect(() => {
    if (posts) return;
    // create controller to canceld request
    const controller = new AbortController();
    // load data
    const fetchData = async () => {
      await loadPosts(controller.signal, currentPage);
    };
    fetchData();
    // cleen up controller
    return () => controller.abort();
  }, [loadPosts, currentPage, posts]);

  return { prevCurrentPage, loadPosts };
}
