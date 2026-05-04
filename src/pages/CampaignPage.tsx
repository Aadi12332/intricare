import React, { useState } from "react";
import { Button, MenuItem, Select, FormControl } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AddIcon from "@mui/icons-material/Add";
import HomeImage from "../assets/images/home-img.png";
import { ThemeMode } from "../types";
import CampaignModal from "./CampaignModal";

interface CampaignPageProps {
  mode: ThemeMode;
  onNewCampaign?: () => void;
}

const menuSx = (
  cardBg: string,
  textColor: string,
  borderColor: string,
  isDark: boolean,
) => ({
  background: cardBg,
  color: textColor,
  border: `1px solid ${borderColor}`,
  borderRadius: "12px",
  boxShadow: "0 8px 30px rgba(0,0,0,0.10)",
  "& .MuiMenuItem-root": {
    fontSize: "13px",
    fontFamily: "Plus Jakarta Sans",
    gap: 1.5,
    "&:hover": { background: "transparent" },
    "&.Mui-selected": { background: "transparent" },
    "&.Mui-focusVisible": { background: "transparent" },
  },
});

const CampaignPage: React.FC<CampaignPageProps> = ({ mode, onNewCampaign }) => {
  const isDark = mode === "dark";
  const bg = isDark ? "#0f172a" : "#f8fafc";
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const textColor = isDark ? "#f1f5f9" : "#1e293b";
  const subText = isDark ? "#94a3b8" : "#64748b";
  const borderColor = isDark ? "#334155" : "#e2e8f0";
  const inputBg = isDark ? "#1e293b" : "#ffffff";
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const dropSx = {
    background: cardBg,
    color: textColor,
    fontSize: "13px",
    fontFamily: "Plus Jakarta Sans",
    height: 34,
    borderRadius: "8px",
    "& .MuiOutlinedInput-notchedOutline": { borderColor },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor },
    "& .MuiSvgIcon-root": { color: subText, fontSize: 18 },
  };

  return (
    <main
      className="flex-1 flex flex-col overflow-auto h-[calc(100vh-64px)]"
      style={{ background: bg }}
    >
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-6">
          <FormControl size="small" sx={{ minWidth: 110 }}>
            <Select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              sx={dropSx}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{
                PaperProps: {
                  sx: menuSx(cardBg, textColor, borderColor, isDark),
                },
                disableScrollLock: true,
              }}
            >
              {["All", "Active", "Paused", "Draft"].map((s) => (
                <MenuItem key={s} value={s} disableRipple>
                  {s}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-[10px] border"
            style={{ background: inputBg, borderColor, flex: 1, maxWidth: 280 }}
          >
            <SearchIcon sx={{ fontSize: 18, color: subText }} />
            <input
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 outline-none bg-transparent text-sm"
              style={{ color: textColor, border: "none" }}
            />
          </div>
        </div>

        <div className="flex flex-col flex-1 items-center justify-center py-16 gap-6">
          <img src={HomeImage} alt="Home" className="max-w-[295px] w-full" />
          <CampaignModal onCreateCampaign={onNewCampaign} />
        </div>
      </div>
    </main>
  );
};

export default CampaignPage;
