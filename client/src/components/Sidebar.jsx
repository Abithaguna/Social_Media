import { useState } from "react";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import Card from "@mui/material/Card";
import { useSelector } from "react-redux";
import { useLocation , useNavigate } from "react-router-dom";

function Sidebar() {
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  const [anchorEl, setAnchorEl] = useState(null);

  const openMenu = Boolean(anchorEl);

  const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleAvatarClick = () => {
    navigate("/me");
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const displayName =
    auth.user?.fname && auth.user?.lname
      ? `${auth.user.fname} ${auth.user.lname}`
      : auth.user?.fname || auth.user?.lname || "Guest";

  const displayHandle = auth.user?.fname
    ? `@${auth.user.fname.toLowerCase()}`
    : "@guest";

  return (
    <Card className="card h-screen flex flex-col justify-between py-5">
      <div className="space-y-8 pl-5">
        <div className="mb-5">
          <span className="logo font-extrabold text-4xl text-teal-400">
            SocioHub
          </span>
        </div>
        <div
          className={`flex items-center space-x-3 mt-6 cursor-pointer transition ${
            location.pathname === "/home/feed"
              ? "text-teal-400 font-bold" 
              : "hover:text-teal-400 " 
          }`}
          onClick={() => navigate("/home/feed")}
        >
          <HomeIcon />
          <p className="font-medium">Home</p>
        </div>

        <div
          className={`flex items-center space-x-3 cursor-pointer transition ${
            location.pathname === "/me"
              ? "text-teal-400 font-bold"
              : "hover:text-teal-400 "
          }`}
          onClick={handleAvatarClick}
        >
          <PersonIcon />
          <p className="font-medium">Profile</p>
        </div>

        <div
          className="flex items-center space-x-3 cursor-pointer hover:text-teal-400 transition"
          onClick={logoutUser}
        >
          <LogoutIcon />
          <p className="font-medium">Logout</p>
        </div>
      </div>

      <div>
        <Divider />
        <div className="pl-5 flex items-center justify-between pt-5">
          <div className="flex items-center space-x-3">
            <Avatar
              src="https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg?w=826&t=st=1711805221~exp=1711805821~hmac=8000422d501b4b12b39e9fcfc545165eb3c23276533c4ab4637b81ec9b88386c"
              onClick={handleAvatarClick}
              className="cursor-pointer"
            />
            <div>
              <p className="font-bold text-xl">{displayName}</p>
              <p className="opacity-70">{displayHandle}</p>
            </div>
          </div>

          <Button
            id="basic-button"
            aria-controls={openMenu ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={openMenu ? "true" : undefined}
            onClick={handleMenuClick}
          >
            <MoreVertIcon />
          </Button>

          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleMenuClose}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >
            <MenuItem onClick={logoutUser}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </Card>
  );
}

export default Sidebar;
