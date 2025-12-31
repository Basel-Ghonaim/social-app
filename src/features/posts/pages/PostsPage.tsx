// mui components
import { LinearProgress } from "@mui/material";

// components
import CardPost from "../components/CardPost";
import PostsPagination from "../components/PostsPagination";

// hooks
import usePosts from "../hooks/usePosts";

// css style
import "./postsStyles.css";
import MainLoading from "../../../components/loading/MainLoading";

export default function PostsPage() {
  const {
    posts,
    currentPage,
    loadPage,
    totalPage,
    previousData,
    isMainLoading,
    isPaginationLoading,
    paginationError,
  } = usePosts();

  return (
    <div className="posts-page">
      <div className="container-posts padding-top">
        {/* Main Loading in first time for fetch data */}
        {isMainLoading ? (
          <MainLoading />
        ) : (
          <div>
            {/* pagination bar */}
            <PostsPagination
              loadPage={loadPage}
              page={currentPage}
              totalPage={totalPage}
            />

            {/* pagination loading  */}
            {isPaginationLoading && <LinearProgress color="secondary" />}

            {/* posts cards */}
            <div className="posts-cards">
              {paginationError?.status === 404 ? (
                // If page is empty or not founds
                <p>{paginationError.message}</p>
              ) : !posts ? (
                // Display previous data while requesting current data
                previousData?.map((post) => (
                  <CardPost key={post.id} post={post} />
                ))
              ) : (
                // Current Data
                posts?.map((post) => <CardPost key={post.id} post={post} />)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
