import React, { useState } from "react";
import {
  Button,
  MenuItem,
  Select,
  FormControl,
  Checkbox,
  IconButton,
  Menu,
  Avatar,
  AvatarGroup,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import PauseIcon from "@mui/icons-material/Pause";
import { ThemeMode } from "../types";
import SynedIcon from "../assets/images/syned-icon.svg";

interface Campaign {
  id: string;
  name: string;
  tags: string[];
  crm: { synced: boolean; label: string; time?: string };
  invitesSent: number;
  invitesAccepted: string;
  replyRate: number;
  replyReceived: string;
  emailSent: number;
  mailOpened: string;
  senders: string[];
  status: "Running" | "Paused";
  dailyLimit: number;
}

const getAvatar = (id: number, type: "men" | "women") =>
  `https://randomuser.me/api/portraits/${type}/${id}.jpg`;

const getSenders = (index: number) => [
  getAvatar((index * 2 + 11) % 99, "men"),
  getAvatar((index * 2 + 12) % 99, "women"),
];

const MOCK: Campaign[] = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i + 1),
  name: "Tech Founder",
  tags: ["LinkedIn", "Email"],
  crm: i % 2
    ? { synced: false, label: "Sync to CRM" }
    : { synced: true, label: "Synced", time: "2h ago" },
  invitesSent: 265,
  invitesAccepted: "15% Accepted",
  replyRate: 125,
  replyReceived: "10% Received",
  emailSent: 400,
  mailOpened: "10% Mail Opened",
  senders: getSenders(i),
  status: "Running",
  dailyLimit: 40,
}));


const menuSx = (cardBg: string, textColor: string, borderColor: string, isDark: boolean) => ({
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

interface AllCampaignPageProps {
  mode: ThemeMode;
}

const AllCampaignPage: React.FC<AllCampaignPageProps> = ({ mode }) => {
  const isDark = mode === "dark";
  const bg = isDark ? "#0f172a" : "#f8fafc";
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const textColor = isDark ? "#f1f5f9" : "#1e293b";
  const subText = isDark ? "#94a3b8" : "#64748b";
  const borderColor = isDark ? "#334155" : "#e2e8f0";
  const headerBg = isDark ? "#1e293b" : "#f8fafc";

  const [selected, setSelected] = useState<string[]>([]);
  const [channelFilter, setChannelFilter] = useState("Channel");
  const [statusFilter, setStatusFilter] = useState("Status");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  const allChecked = selected.length === MOCK.length;
  const toggleAll = () => setSelected(allChecked ? [] : MOCK.map((c) => c.id));
  const toggleOne = (id: string) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const openMenu = (e: React.MouseEvent<HTMLElement>, id: string) => {
    setMenuAnchor(e.currentTarget);
    setMenuId(id);
  };
  const closeMenu = () => { setMenuAnchor(null); setMenuId(null); };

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

  const cols = [
    { label: "ALL CAMPAIGNS", flex: 2.2 },
    { label: "CRM", flex: 1.4 },
    { label: "INVITES SENT", flex: 1.2 },
    { label: "REPLY RATE", flex: 1.2 },
    { label: "EMAIL SENT", flex: 1.2 },
    { label: "SENDER", flex: 0.9 },
    { label: "STATUS", flex: 1.1 },
    { label: "DAILY LIMIT", flex: 1.2 },
    { label: "", flex: 0.3 },
  ];

  return (
    <main className="flex-1 flex flex-col overflow-auto h-[calc(100vh-64px)]" style={{ background: bg }}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold m-0" style={{ color: textColor }}>All Campaigns List</h1>
            <p className="text-sm mt-0.5 m-0" style={{ color: subText }}>A quick look at all of your outreach initiatives.</p>
          </div>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              background: "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)",
              color: "#fff",
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 600,
              borderRadius: "10px",
              px: 2.5,
              py: 1,
              textTransform: "none",
              fontSize: "13px",
              boxShadow: "0 4px 14px rgba(37,99,235,0.30)",
            }}
          >
            New Campaign
          </Button>
        </div>

        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <FormControl size="small">
              <Select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                sx={dropSx}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={{ PaperProps: { sx: menuSx(cardBg, textColor, borderColor, isDark) }, disableScrollLock: true }}
              >
                {["Channel", "LinkedIn", "Email"].map((s) => (
                  <MenuItem key={s} value={s} disableRipple>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small">
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={dropSx}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={{ PaperProps: { sx: menuSx(cardBg, textColor, borderColor, isDark) }, disableScrollLock: true }}
              >
                {["Status", "Running", "Paused"].map((s) => (
                  <MenuItem key={s} value={s} disableRipple>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <button
              style={{
                background: "transparent",
                border: `1px solid ${borderColor}`,
                color: subText,
                borderRadius: "8px",
                padding: "5px 14px",
                fontSize: "13px",
                fontFamily: "Plus Jakarta Sans",
                cursor: "pointer",
                height: 34,
              }}
            >
              Clear All
            </button>
          </div>

          <button
            style={{
              background: "transparent",
              border: "none",
              color: subText,
              fontSize: "13px",
              fontFamily: "Plus Jakarta Sans",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <FileDownloadOutlinedIcon sx={{ fontSize: 17 }} />
            Export List
          </button>
        </div>

        <div className="overflow-auto">
          <div className="rounded-xl border overflow-hidden min-w-[1100px]" style={{ background: cardBg, borderColor }}>
          <div
            className="flex items-center px-4 py-2.5 border-b"
            style={{ background: headerBg, borderColor }}
          >
            <Checkbox
              checked={allChecked}
              indeterminate={selected.length > 0 && !allChecked}
              onChange={toggleAll}
              size="small"
              sx={{
                color: borderColor,
                "&.Mui-checked": { color: "#2563eb" },
                "&.MuiCheckbox-indeterminate": { color: "#2563eb" },
                p: 0,
                mr: 2,
              }}
            />
            {cols.map((col) => (
              <div
                key={col.label}
                style={{
                  flex: col.flex,
                  fontSize: "11px",
                  fontWeight: 600,
                  color: subText,
                  fontFamily: "Plus Jakarta Sans",
                  letterSpacing: "0.04em",
                }}
              >
                {col.label}
              </div>
            ))}
          </div>

          {MOCK.map((camp) => {
            const isChecked = selected.includes(camp.id);
            return (
              <div
                key={camp.id}
                className="flex items-center px-4 py-3 border-b last:border-b-0 transition-colors"
                style={{
                  borderColor,
                  background: isChecked ? (isDark ? "#1e3a5f" : "#eff6ff") : cardBg,
                }}
              >
                <Checkbox
                  checked={isChecked}
                  onChange={() => toggleOne(camp.id)}
                  size="small"
                  sx={{
                    color: borderColor,
                    "&.Mui-checked": { color: "#2563eb" },
                    p: 0,
                    mr: 2,
                  }}
                />

                <div style={{ flex: 2.2 }}>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: textColor }}>{camp.name}</span>
                    {camp.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
                          color: "#2563eb",
                          background: "#dbeafe",
                          borderRadius: "4px",
                          padding: "1px 6px",
                          fontFamily: "Plus Jakarta Sans",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs m-0 mt-0.5" style={{ color: subText }}>Created On: 21 Jan, 2026</p>
                </div>

                <div style={{ flex: 1.4 }}>
                  {camp.crm.synced ? (
                    <div className="flex items-center gap-1">
                      <img src={SynedIcon} alt="Synced" style={{ width: 14, height: 14, color: "#f97316" }} />
                      <div>
                        <p className="text-xs font-semibold m-0" style={{ color: textColor }}>{camp.crm.label}</p>
                        <p className="text-xs m-0" style={{ color: subText }}>{camp.crm.time}</p>
                      </div>
                    </div>
                  ) : (
                    <button
                      style={{
                        fontSize: "12px",
                        color: subText,
                        background: "transparent",
                        border: `1px solid ${borderColor}`,
                        borderRadius: "6px",
                        padding: "3px 10px",
                        cursor: "pointer",
                        fontFamily: "Plus Jakarta Sans",
                      }}
                    >
                      {camp.crm.label}
                    </button>
                  )}
                </div>

                <div style={{ flex: 1.2 }}>
                  <p className="text-sm font-semibold m-0" style={{ color: textColor }}>{camp.invitesSent}</p>
                  <p className="text-xs m-0" style={{ color: subText }}>{camp.invitesAccepted}</p>
                </div>

                <div style={{ flex: 1.2 }}>
                  <p className="text-sm font-semibold m-0" style={{ color: textColor }}>{camp.replyRate}</p>
                  <p className="text-xs m-0" style={{ color: subText }}>{camp.replyReceived}</p>
                </div>

                <div style={{ flex: 1.2 }}>
                  <p className="text-sm font-semibold m-0" style={{ color: textColor }}>{camp.emailSent}</p>
                  <p className="text-xs m-0" style={{ color: subText }}>{camp.mailOpened}</p>
                </div>

               <div style={{ flex: 0.9 }}>
  <AvatarGroup
    max={3}
    sx={{
      justifyContent: "flex-end",
      "& .MuiAvatar-root": {
        width: 30,
        height: 30,
        fontSize: 11,
        border: `2px solid ${cardBg}`,
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      },
    }}
  >
    {camp.senders.map((src, i) => (
      <Avatar
        key={i}
        src={src}
        sx={{
          width: 30,
          height: 30,
        }}
      />
    ))}
  </AvatarGroup>
</div>

                <div style={{ flex: 1.1 }}>
                  <div
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg"
                    style={{ background: "#dcfce7", border: "1px solid #bbf7d0" }}
                  >
                    <PauseIcon sx={{ fontSize: 13, color: "#16a34a" }} />
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#16a34a", fontFamily: "Plus Jakarta Sans" }}>
                      {camp.status}
                    </span>
                  </div>
                </div>

                <div style={{ flex: 1.2 }}>
                  <div
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium"
                    style={{
                      border: `1px solid ${borderColor}`,
                      color: textColor,
                      fontFamily: "Plus Jakarta Sans",
                      background: "transparent",
                    }}
                  >
                    {camp.dailyLimit} invites/day
                  </div>
                </div>

                <div style={{ flex: 0.3, display: "flex", justifyContent: "flex-end" }}>
                  <IconButton size="small" onClick={(e) => openMenu(e, camp.id)} sx={{ color: subText }}>
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={closeMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          sx: {
            background: cardBg,
            color: textColor,
            border: `1px solid ${borderColor}`,
            borderRadius: "12px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.10)",
            minWidth: 180,
            "& .MuiMenuItem-root": {
              fontSize: "13px",
              fontFamily: "Plus Jakarta Sans",
              gap: 1.5,
              py: 1,
              "&:hover": { background: isDark ? "#334155" : "#f8fafc" },
            },
          },
        }}
      >
        <MenuItem onClick={closeMenu} disableRipple>
          <BarChartOutlinedIcon sx={{ fontSize: 16, color: subText }} />
          View Analytics
        </MenuItem>
        <MenuItem onClick={closeMenu} disableRipple>
          <AccountTreeOutlinedIcon sx={{ fontSize: 16, color: subText }} />
          Edit Sequence
        </MenuItem>
        <MenuItem onClick={closeMenu} disableRipple>
          <ContentCopyOutlinedIcon sx={{ fontSize: 16, color: subText }} />
          Duplicate
        </MenuItem>
      </Menu>
    </main>
  );
};

export default AllCampaignPage;