import React from "react";
import { Avatar, IconButton } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { ThemeMode, User } from "../types";
import Menu from "../assets/images/sidebar-icon.svg";
import MenuLight from "../assets/images/sidebar-icon-light.svg";
interface TopbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  breadcrumb: string;
  user: User;
  mode: ThemeMode;
}

const Topbar: React.FC<TopbarProps> = ({
  sidebarOpen,
  onToggleSidebar,
  breadcrumb,
  user,
  mode,
}) => {
  const isDark = mode === "dark";
  const bg = isDark ? "#1e293b" : "#ffffff";
  const textColor = isDark ? "#f1f5f9" : "#1e293b";
  const subText = isDark ? "#94a3b8" : "#64748b";
  const borderColor = isDark ? "#334155" : "#e2e8f0";

  return (
    <header
      className="flex items-center justify-between px-6 py-3 border-b"
      style={{
        background: bg,
        borderColor: borderColor,
        minHeight: 64,
      }}
    >
      <div className="flex items-center gap-3">
        {( !sidebarOpen || window.innerWidth < 768 ) && (
          <IconButton onClick={onToggleSidebar} size="small" style={{ color: subText }}>
            <img src={!isDark ? Menu : MenuLight} alt="" />
          </IconButton>
        )}
        <div className="md:flex items-center gap-1.5 text-sm hidden" style={{ color: subText }}>
          <HomeIcon sx={{ fontSize: 16, color: subText }} />
          <span style={{ color: subText }}>&gt;</span>
          <span className="font-medium" style={{ color: textColor }}>
            {breadcrumb}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold leading-none" style={{ color: textColor }}>
            {user.name}
          </p>
          <p className="text-xs" style={{ color: subText }}>
            {user.role}
          </p>
        </div>
        <div className="relative">
          <Avatar src={user.avatar} alt={user.name} sx={{ width: 36, height: 36 }} />
          <span
            className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2"
            style={{
              background: "#22c55e",
              borderColor: bg,
            }}
          />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
