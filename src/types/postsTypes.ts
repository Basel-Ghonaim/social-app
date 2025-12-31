export interface PostsResponse {
  data: Post[];
  links: LinksInfo;
  meta: MetaInfo;
}

export interface Post {
  author: Author;
  body: string;
  comments_count: number;
  created_at: string;
  id: number;
  image: string;
  tags: string[];
  title: string;
}

export interface LinksInfo {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
}

export interface MetaInfo {
  current_page: number;
  from: number;
  last_page: number;
  path: string;
  per_page: number;
  to: number;
  total: number;
}

export interface Author {
  created_at: string;
  email: string;
  id: number;
  name: string;
  updated_at: string;
  username: string;
  profile_image: string;
}
