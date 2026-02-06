import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
// import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { NavLink } from "react-router-dom";
import { links } from "../services";

const Navbar = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const { user } = useUser();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      sx={{
        bgcolor: "#222",
        boxShadow: "0px 0px 9px blue",
        height: "80px",
        alignItems: "center",
        display: "flex",
      }}
    >
      <Container>
        <Toolbar>
          <AdbIcon
            sx={{
              display: { xs: "none", md: "flex" },
              color: "#227fcb",
              fontSize: "30px",
            }}
          />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/home"
            sx={{
              mr: 15,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
              fontSize: "30px",
            }}
          >
            Our<span className="text-indigo-700">Team</span>
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            ></Menu>
          </Box>
          <AdbIcon sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
          <Typography
            variant="h4"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            LOGO
          </Typography>
          <Box
            sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, gap: 4 }}
          >
            {links.map((page, key) => (
              <NavLink
                key={key}
                to={page.href}
                className={({ isActive }) =>
                  `
       ${isActive ? "bg-blue-900  rounded-[5px]" : ""}`
                }
                onClick={handleCloseNavMenu}
              >
                <Button sx={{ color: "white", opacity: "70%" }}>
                  {page.link}
                </Button>
              </NavLink>
            ))}
          </Box>
          <Box sx={{ flexGrow: 0 }}>
            <IconButton sx={{ p: 0 }}>
              <div className="flex items-center gap-4">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="p-[5px_10px] text-[15px] cursor-pointer rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-500 hover:text-indigo-50 transition">
                      Login
                    </button>
                  </SignInButton>

                  <SignUpButton mode="modal">
                    <button className="p-[5px_10px] text-[15px] rounded-lg cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 transition">
                      Sign up
                    </button>
                  </SignUpButton>
                </SignedOut>

                <SignedIn>
                  <div className="flex items-center gap-3">
                    <p className="text-[18px] text-indigo-200 ml-3.75">
                      {user?.firstName}
                    </p>
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: "w-15 h-15",
                        },
                      }}
                    />
                  </div>
                </SignedIn>
              </div>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
export default Navbar;
