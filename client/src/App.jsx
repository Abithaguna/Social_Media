import Authentication from "./Pages/Authentication/Authentication";
import HomePage from "./Pages/HomePage";
import { Routes, Route } from "react-router-dom";
import {useSelector, useDispatch} from "react-redux";
import { getUserProfile } from "./state/Auth/authActions";
import { useEffect } from "react";
import Feed from "./components/Feed";
import PersonalPage from "./components/personalPage"; 
import { getAllPosts } from "./state/Post/post.action";
import { ThemeProvider } from "@mui/material";
import { DarkTheme } from "./theme/DarkTheme";

function App() {
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(getUserProfile(localStorage.getItem("token")));
    dispatch(getAllPosts());
  },[localStorage.getItem("token")]);
  
  const user = useSelector((state)=>state.auth.user);
  console.log(user)
  
  return (
    <ThemeProvider theme={DarkTheme}>
      <Routes>
        <Route
          index
          path="/*"
          element={user ? <HomePage /> : <Authentication />}
        />
        <Route path="/me" element={<PersonalPage user={user} />} />
        
      </Routes>
    </ThemeProvider>
  );
}

export default App;
