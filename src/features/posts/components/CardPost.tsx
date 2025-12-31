import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import type { Post } from "../../../types/postsTypes";

interface PostProps {
  post: Post;
}

export default function CardPost({ post }: PostProps) {
  return (
    <Card sx={{ flexBasis: "calc(20% - 20px)" }}>
      <CardHeader
        avatar={<Avatar src={post.author.profile_image} aria-label="recipe" />}
        action={<IconButton aria-label="settings"></IconButton>}
        title={post.author.username}
        subheader={post.author.created_at}
      />
      <CardMedia
        component="img"
        height="194"
        image={post.image}
        alt={post.author.name}
        loading="lazy"
        sx={{bgcolor: "#ccc"}}
      />
      <CardContent>
        <Typography>{post.title}</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {post.body}
        </Typography>
      </CardContent>
    </Card>
  );
}
