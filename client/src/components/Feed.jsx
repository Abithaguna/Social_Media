import { useEffect, useState } from "react";
import { Avatar, Card, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import PostCard from "./PostCard";
import ImageIcon from "@mui/icons-material/Image";
import CreatePostModal from "./CreatePostModal";
import { useDispatch, useSelector } from "react-redux";
import { getAllPosts } from "../state/Post/post.action";

function Feed() {
  const [open, setOpen] = useState(false);
  const [showCard, setShowCard] = useState(false); 

  const dispatch = useDispatch();
  const comments = useSelector((state) => state.post.comments);
  const posts = useSelector((state) => state.post.posts);

  const handleOpenCreatePostModel = () => setOpen(true);
  const handleCloseCreatePostModel = () => setOpen(false);

  useEffect(() => {
    dispatch(getAllPosts());
  }, [comments]);

  return (
    <>
      <div className="px-20">
        <IconButton
          color="primary"
          style={{
            position: "fixed",
            bottom: "40px",
            right: "400px",
            zIndex: 50,
            backgroundColor: "white",
          }}
          onClick={() => setShowCard(!showCard)}
        >
          <AddIcon />
        </IconButton>

        
        {showCard && (
          <Card className="p-5 fixed top-16 right-24 w-[350px] shadow-lg z-40">
            <div className="flex justify-between items-center">
              <Avatar />
              <input
                readOnly
                onClick={handleOpenCreatePostModel}
                className="ml-5 h-10 outline-none w-full bg-transparent border border-[#3b4054] rounded-full px-5 cursor-text"
                type="text"
                placeholder="Create Post"
              />
            </div>
            <div className="flex justify-center space-x-9 mt-5">
              <div className="flex items-center">
                <IconButton color="primary" onClick={handleOpenCreatePostModel}>
                  <ImageIcon />
                </IconButton>
                <span>media</span>
              </div>
            </div>
          </Card>
        )}

        
        <div className="mt-5 space-y-5">
          {posts.map((post, index) => (
            <PostCard key={index} post={post} />
          ))}
        </div>

        
        <CreatePostModal open={open} handleClose={handleCloseCreatePostModel} />
      </div>
    </>
  );
}

export default Feed;
