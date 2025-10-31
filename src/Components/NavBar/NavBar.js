import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Box,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PsychologyIcon from "@mui/icons-material/Psychology";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import { useTheme } from "@mui/material/styles";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";
import { FiLogOut } from "react-icons/fi";
import image from "../../Assets/baby.svg";

const drawerWidth = 250;
const brandColor = "#ff7043";

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/home/dashboard" },
  { text: "LifeShield", icon: <FavoriteBorderIcon />, path: "/home/lifeshield" },
  { text: "NeuroPlay", icon: <PsychologyIcon />, path: "/home/neuroplay" },
  { text: "FeedCare", icon: <RestaurantIcon />, path: "/home/feedcare" },
  { text: "ParentLink", icon: <FavoriteIcon />, path: "/home/parentlink" },
  { text: "DataHub", icon: <BarChartIcon />, path: "/home/datahub" },
  { text: "Settings", icon: <SettingsIcon />, path: "/home/settings" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [name, setName] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setName(user.displayName || user.email.split("@")[0]);
      else setName("");
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("authId");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <Toolbar sx={{ background: "#fff", color: brandColor, display: "flex", alignItems: "center", gap: 1 }}>
        <img src={image} alt="baby icon" style={{ height: 50, width: 50 }} />
        <Typography variant="h6" sx={{ color: brandColor }}>Nurtura ONE</Typography>
      </Toolbar>

      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={currentPath === item.path}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: brandColor,
                  color: "#fff",
                  "& .MuiListItemIcon-root": { color: "#fff" },
                },
                "&:hover": { backgroundColor: "#ffe3d3" },
              }}
            >
              <ListItemIcon sx={{ color: brandColor }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box
        sx={{
          position: "absolute",
          bottom: 10,
          left: 10,
          right: 10,
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(0,0,0,0.1)",
          alignItems: "center",
          p: "10px 15px",
          backgroundColor: "#fff",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              backgroundColor: "#4f46e5",
              color: "#fff",
              fontWeight: "bold",
              fontSize: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              mr: 1,
            }}
          >
            {name.charAt(0).toUpperCase()}
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography sx={{ fontWeight: 600 }}>{name}</Typography>
            <Typography sx={{ fontSize: 12, color: "gray" }}>Emma's Parent</Typography>
          </Box>
        </Box>
        <Box onClick={handleLogout} sx={{ cursor: "pointer", color: "#ef4444" }}>
          <FiLogOut size={20} />
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          background: "#fff",
          color: brandColor,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          boxShadow: "none",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {isMobile && (
            <IconButton edge="start" color="inherit" onClick={toggleDrawer}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "start" }}>
            {menuItems.find((m) => m.path === currentPath)?.text || "Dashboard"}
          </Typography>
          <IconButton />
        </Toolbar>
      </AppBar>

      <Box component="nav">
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={toggleDrawer}
            ModalProps={{ keepMounted: true }}
            sx={{ "& .MuiDrawer-paper": { width: drawerWidth, background: "#fff", color: brandColor } }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            sx={{ "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", background: "#fff", color: brandColor } }}
            open
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>
    </Box>
  );
};

export default Navbar;
