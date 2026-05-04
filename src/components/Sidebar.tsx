import React from "react";
import {
  Avatar,
  Divider,
  IconButton,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import CampaignIcon from "@mui/icons-material/Campaign";
import LogoutIcon from "../assets/images/logout-icon.svg";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import MenuIcon from "@mui/icons-material/Menu";
import { ThemeMode, User } from "../types";
import { Home } from "@mui/icons-material";
import Logo from "../assets/images/logofavicon.svg";
import Menu from "../assets/images/sidebar-icon.svg";
import MenuLight from "../assets/images/sidebar-icon-light.svg";

interface SidebarProps {
  open: boolean;
  mode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  user: User;
  activeNav: string;
  onNavChange: (nav: string) => void;
    sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const navItems = [{ label: "Campaign", icon: <Home fontSize="small" /> },
  { label: "All Campaigns", icon: <CampaignIcon fontSize="small" /> }
];

const Sidebar: React.FC<SidebarProps> = ({
  open,
  mode,
  onThemeChange,
  user,
  activeNav,
  onNavChange,
  sidebarOpen,
  onToggleSidebar,
}) => {
  const isDark = mode === "dark";

  const bg = isDark ? "#1e293b" : "#ffffff";
  const gradientBg = "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)";
  const textColor = isDark ? "#f1f5f9" : "#1e293b";
  const subText = isDark ? "#94a3b8" : "#64748b";
const borderColor = isDark ? "#334155" : "#e2e8f0";
const activeBg = gradientBg;
const hoverBg = isDark ? "#334155" : "#f1f5f9";

  return (
    <aside
      className="sidebar-transition flex flex-col h-full overflow-hidden"
      style={{
        width: open ? 240 : 0,
        minWidth: open ? 240 : 0,
        background: bg,
        borderRight: `1px solid ${borderColor}`,
        position: "relative",
      }}
    >
      <div
        className="flex flex-col h-full"
        style={{
          opacity: open ? 1 : 0,
          transition: "opacity 0.2s",
          pointerEvents: open ? "auto" : "none",
          minWidth: 240,
        }}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center"
          >
            <img src={Logo} alt="" />
          </div>
          <span
            className="font-bold text-base"
            style={{ color: textColor, whiteSpace: "nowrap" }}
          >
            Frontend Task
          </span>
        </div>
          <div onClick={onToggleSidebar} style={{ color: subText, cursor: "pointer" }}>
            <img src={!isDark ? Menu : MenuLight} alt="" />
          </div>
        </div>

        <nav className="flex-1 px-3 mt-2">
          {navItems.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <button
                key={item.label}
                onClick={() => {onNavChange(item.label); if (window.innerWidth < 768) onToggleSidebar();}}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all duration-150 text-sm font-medium"
                style={{
                  background: isActive ? activeBg : "transparent",
                  color: isActive ? "#ffffff" : textColor,
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      hoverBg;
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "transparent";
                }}
              >
                <span style={{ color: isActive ? "#ffffff" : "#2563eb" }}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3">
          <div
            className="rounded-xl p-3"
            style={{ background: isDark ? "#0f172a" : "#f8fafc", border: `1px solid ${borderColor}` }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="relative">
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  sx={{ width: 36, height: 36 }}
                />
                <span
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white"
                  style={{ background: "#22c55e" }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-semibold truncate"
                  style={{ color: textColor, margin: 0 }}
                >
                  {user.name}
                </p>
                <p
                  className="text-xs truncate"
                  style={{ color: subText, margin: 0 }}
                >
                  {user.role}
                </p>
              </div>
              <Tooltip title="Logout">
                <div className="bg-[#E1E7F1] rounded-lg p-2">
                  <img src={LogoutIcon} alt="Logout" style={{ width: 20, height: 20 }} />
                </div>
              </Tooltip>
            </div>

            <Divider sx={{ my: 1, borderColor: borderColor }} />

            <p className="text-xs mb-1" style={{ color: subText }}>
              Email
            </p>
            <p
              className="text-xs font-medium truncate"
              style={{ color: textColor }}
            >
              {user.email}
            </p>

          </div>
            <ToggleButtonGroup
              value={mode}
              exclusive
              onChange={(_, val) => val && onThemeChange(val)}
              size="small"
              fullWidth
              sx={{
                borderRadius: "20px",
                background: isDark ? "#334155" : "#e2e8f0",
                padding: "2px",
                marginTop: "8px",
                "& .MuiToggleButton-root": {
                  flex: 1,
                  border: `1px solid ${borderColor}`,
                  borderRadius: "20px",
                  color: subText,
                  fontSize: "12px",
                  py: 0.5,
                  textTransform: "none",
                  fontFamily: "Plus Jakarta Sans",
                  "&.Mui-selected": {
                    background: isDark ? "#0f172a" : "#fff",
                    color: textColor,
                  },
                },
              }}
            >
              <ToggleButton value="light">
                <LightModeIcon sx={{ fontSize: 14, mr: 0.5 }} />
                Light
              </ToggleButton>
              <ToggleButton value="dark">
                <DarkModeIcon sx={{ fontSize: 14, mr: 0.5 }} />
                Dark
              </ToggleButton>
            </ToggleButtonGroup>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
