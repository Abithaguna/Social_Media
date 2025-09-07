import { Grid } from "@mui/material";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router-dom";
import Feed from "../components/Feed";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUserProfile } from "../state/Auth/authActions";

function HomePage() {
  const dispatch = useDispatch();
  const location = useLocation();
  console.log("Current pathname:", location.pathname);

  useEffect(() => {
    dispatch(getUserProfile(localStorage.getItem("token")));
  }, []);

  return (
    <div className="px-20">
      <Grid container spacing={0}>
        <Grid item xs={12} lg={3}>
          <div className="sticky top-0">
            <Sidebar />
          </div>
        </Grid>

        <Grid
          item
          xs={12}
          lg={location.pathname.startsWith("/home/profile") ? 9 : 6}
          className="px-5 flex justify-center"
        >
          <Routes>
            <Route index path="/home" element={<Feed />} />
            <Route path="/home/feed" element={<Feed />} />
          </Routes>
        </Grid>

        {!location.pathname.startsWith("/home/profile") && (
          <Grid item xs={12} lg={3}>
            <div></div>
          </Grid>
        )}
      </Grid>
    </div>
  );
}

export default HomePage;
