import PostsPage from "../features/posts/pages/PostsPage";

export const layoutPages = [
  { path: "/socialapp", element: <PostsPage /> },
  { path: "profile", element: <div>profile page</div> },
  { path: "settings", element: <div>settingd page</div> },
];
