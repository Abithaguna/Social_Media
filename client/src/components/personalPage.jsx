import { useEffect } from "react";
import { Avatar, Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import PostCard from "./PostCard";
import { getAllPosts } from "../state/Post/post.action";

function PersonalPage() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const posts = useSelector((state) => state.post.posts);

  
  const myPosts = posts.filter((p) => p.user?.id === auth.user?.id);

  useEffect(() => {
    dispatch(getAllPosts());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-12 min-h-screen bg-[#2f3532] text-white">
     
      <div className="col-span-3 border-r border-gray-700 sticky top-0 h-screen ml-[80px]">
  <Sidebar />
</div>

     
<div className="col-span-6 px-20 py-6">

  <div className="bg-[#1f2124] p-6 rounded-2xl shadow-lg mb-8 w-full max-w-md ml-6 ">
  
  <div className="flex items-center space-x-6">
    <Avatar
      src="https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg"
      sx={{ width: 60, height: 60 }}
    />
    <div>
      <h1 className="text-xl font-bold">
        {auth.user?.fname} {auth.user?.lname}
      </h1>
      <p className="opacity-70">@{auth.user?.fname?.toLowerCase()}</p>
    </div>
  </div>

  
  <p className="text-sm opacity-80 mb-4 pt-5">
    # This is my personal profile.
  </p>

  
  <div className="flex justify-between text-sm font-medium">
      <p>
      <span className="font-bold">{myPosts?.length || 0}</span> Posts
    </p>
    <p>
      <span className="font-bold">120</span> Followers
    </p>
    <p>
      <span className="font-bold">180</span> Following
    </p>
  </div>
</div>


  
  <h2 className="text-lg font-bold mb-4 ml-6">My Posts</h2>
  <div className="space-y-5 flex flex-col items-start ml-6">
    {myPosts.length > 0 ? (
      myPosts.map((post, index) => (
        <div key={index} className="w-full max-w-md">
          <PostCard post={post} />
        </div>
      ))
    ) : (
      <p className="opacity-70">You haven’t posted anything yet.</p>
    )}
  </div>
</div>


      
      <div className="col-span-3"></div>
    </div>
  );
}

export default PersonalPage;
