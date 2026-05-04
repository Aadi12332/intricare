import React, { useState, useEffect } from "react";
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  IconButton,
} from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CampaignPage from "./pages/CampaignPage";
import { useThemeMode } from "./hooks/useThemeMode";
import { User } from "./types";
import AllCampaignPage from "pages/AllCampaignPage";
import CreateCampaignPage from "pages/CreateCampaignPage";

const MOCK_USER: User = {
  name: "John Doe",
  role: "Admin",
  email: "johndoe@gmail.com",
  avatar: "https://randomuser.me/api/portraits/men/75.jpg",
};

const App: React.FC = () => {
  const { mode, toggleMode } = useThemeMode();
  const [activeNav, setActiveNav] = useState("Campaign");
  const [showCreate, setShowCreate] = useState(false);
  const isDark = mode === "dark";
  const theme = useTheme();
const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

const [sidebarOpen, setSidebarOpen] = useState(!isMdDown);
useEffect(() => {
  setSidebarOpen(!isMdDown);
}, [isMdDown]);
  const muiTheme = createTheme({
    palette: {
      mode,
      primary: { main: "#2563eb" },
      background: {
        default: isDark ? "#0f172a" : "#f8fafc",
        paper: isDark ? "#1e293b" : "#ffffff",
      },
    },
    typography: {
      fontFamily: "Plus Jakarta Sans, sans-serif",
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily: "Plus Jakarta Sans, sans-serif",
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <div
        className="flex h-screen overflow-hidden"
        style={{ background: isDark ? "#0f172a" : "#f1f5f9" }}
      >
        <div className="fixed md:relative h-svh overflow-auto z-10">
          {sidebarOpen && 
          <div className="fixed bg-black/50 inset-0 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
          <Sidebar
          open={sidebarOpen}
          mode={mode}
          onThemeChange={toggleMode}
          user={MOCK_USER}
          activeNav={activeNav}
          onNavChange={setActiveNav}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        </div>

        <div className="flex flex-col flex-1 overflow-hidden">
          <div style={{ position: "relative" }}>
            <Topbar
              sidebarOpen={sidebarOpen}
              onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
              breadcrumb={activeNav}
              user={MOCK_USER}
              mode={mode}
            />
          </div>

          <div className="flex-1 overflow-auto">
            {activeNav === "Campaign" &&
              (showCreate ? (
                <CreateCampaignPage
                  mode={mode}
                  onClose={() => setShowCreate(false)}
                />
              ) : (
                <CampaignPage
                  mode={mode}
                  onNewCampaign={() => setShowCreate(true)}
                />
              ))}

            {activeNav === "All Campaigns" && <AllCampaignPage mode={mode} />}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
