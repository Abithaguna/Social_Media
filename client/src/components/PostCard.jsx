import React, { useState } from "react";
import {
  Card,
  CardHeader,
  Avatar,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Divider,
} from "@mui/material";
import { red } from "@mui/material/colors";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { createComment, likePost } from "../state/Post/post.action";


function PostCard({ post }) {
  const currentUserId = useSelector((state) => state.auth.user.id);

  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(
    post.likedBy.some((user) => user.id === currentUserId)
  );

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const dispatch = useDispatch();

  console.log("Post data:", post);


  function handleCreateComment(content) {
    const reqData = {
      postId: post.id,
      data: {
        content,
      },
    };
    dispatch(createComment(reqData));
  }

  function handleLikePost() {
    dispatch(likePost(post.id))
      .then(() => {
        setIsLiked(!isLiked);
      })
      .catch((error) => {
        console.error("Error Liking Post", error);
      });
  }

  return (
    <Card>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            {post.user.fname?.[0]}
          </Avatar>
        }
        title={post.user.fname + " " + post.user.lname}
        subheader={
          post.user
            ? `@${post.user.fname?.toLowerCase() ?? ""}_${
                post.user.lname?.toLowerCase() ?? ""
              }`
            : ""
        }
      />

      {post.image && (
        <CardMedia component="img" height="100" image={post.image} alt="" />
      )}

      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {post.caption || "DEFAULT POST"}
        </Typography>
      </CardContent>
      <CardActions className="flex justify-between" disableSpacing>
        <div>
          <IconButton onClick={handleLikePost}>
            {isLiked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
          </IconButton>

          <IconButton
            onClick={() => {
              setShowComments(!showComments);
            }}
          >
            {/* <ChatBubbleIcon /> */}
          </IconButton>
        </div>
      </CardActions>

      {showComments && (
        <section>
          <div className="flex items-center space-x-5 mx-3 my-5">
            <Avatar />
            <input
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleCreateComment(e.target.value);
                  e.target.value = "";
                }
              }}
              type="text"
              className="w-full outline-none bg-transparent border border-[#3b4054] rounded-full px-5 py-2"
              placeholder="Write a comment..."
            />
          </div>
          <Divider />
          <div className="mx-3 my-5 space-y-2 text-xs">
            {post.comments.map((comment, index) => (
              <div className="flex items-center space-x-5" key={index}>
                <Avatar
                  sx={{ height: "2rem", width: "2rem", fontSize: ".8rem" }}
                >
                  {(comment.user?.fname?.[0] ?? "") +
                    (comment.user?.lname?.[0] ?? "")}
                </Avatar>
                <p>{comment.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </Card>
  );
}

PostCard.propTypes = {
  post: PropTypes.object.isRequired,
};

export default PostCard;

