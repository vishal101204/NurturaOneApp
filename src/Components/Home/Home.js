import { Box, Toolbar } from "@mui/material";
import Navbar from "../NavBar/NavBar";
import { Routes, Route } from "react-router-dom";
import DashboardPage from "../Pages/DashboardPage";
import LifeShieldPage from "../Pages/LifeShieldPage";
import NeuroPlayPage from "../Pages/NeuroPlayPage";
import FeedCarePage from "../Pages/FeedCarePage";
import ParentLinkPage from "../Pages/ParentLinkPage";
import DataHubPage from "../Pages/DataHubPage";
import SettingsPage from "../Pages/SettingsPage";

export default function Homepage() {
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, bgcolor: "#fffff", p: 3 }}>
        <Toolbar />
        <Routes>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="lifeshield" element={<LifeShieldPage />} />
          <Route path="neuroplay" element={<NeuroPlayPage />} />
          <Route path="feedcare" element={<FeedCarePage />} />
          <Route path="parentlink" element={<ParentLinkPage />} />
          <Route path="datahub" element={<DataHubPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Routes>
      </Box>
    </Box>
  );
}
