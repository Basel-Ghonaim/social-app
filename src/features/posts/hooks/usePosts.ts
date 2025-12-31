import { useState } from "react";

import { useAppSelector } from "../../../store/reduxHooks";

import { usePaginationPosts } from "./internal/usePaginationPosts";

export default function usePosts() {
  // redux hooks
  const { postsPages, linksPages, metaPages, statusPages, error } =
    useAppSelector((state) => state.posts);

  // current page state
  const [currentPage, setCurrentPage] = useState<number>(1);

  // response current page
  const posts = postsPages[currentPage];
  const links = linksPages[currentPage];
  const meta = metaPages[currentPage];

  // fetch pagination posts hooks
  const { prevCurrentPage } = usePaginationPosts(currentPage, posts);

  // previous data
  const previousData = postsPages[prevCurrentPage];

  // load page
  const loadPage = (page: number) => {
    setCurrentPage(page);
  };

  // error type
  const mainError = error.main;
  const paginationError = error.paginationError;

  // loading type request
  const isMainLoading = statusPages.loading === "loading";
  const isPaginationLoading = statusPages.paginationLoading === "loading";

  return {
    posts,
    links,
    meta,
    previousData,
    currentPage,
    loadPage,
    totalPage: meta?.last_page || metaPages[1]?.last_page,
    isMainLoading,
    isPaginationLoading,
    mainError,
    paginationError,
  };
}
