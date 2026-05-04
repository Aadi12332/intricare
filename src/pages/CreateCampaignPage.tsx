import React, { useState } from "react";
import { ThemeMode } from "../types";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import CloudDownloadOutlinedIcon from "@mui/icons-material/CloudDownloadOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckIcon from "@mui/icons-material/Check";

interface Props {
  mode: ThemeMode;
  onClose?: () => void;
}

type ImportMethod = "linkedin" | "csv" | "lookalike" | "webhook" | null;

const STEPS = [
  {
    label: "Define Target Audience",
    icon: <ListAltOutlinedIcon fontSize="small" />,
  },
  {
    label: "Sender Profiles",
    icon: <PersonOutlineOutlinedIcon fontSize="small" />,
  },
  { label: "Settings", icon: <SettingsOutlinedIcon fontSize="small" /> },
  { label: "Stats", icon: <BarChartOutlinedIcon fontSize="small" /> },
];

const IMPORT_OPTIONS = [
  {
    key: "linkedin",
    icon: <LinkedInIcon sx={{ fontSize: 20, color: "#3b5fc0" }} />,
    title: "LinkedIn Search",
    desc: "(Basic, Sales Nav, Post, Group or Event URL)",
    link: null,
  },
  {
    key: "csv",
    icon: <CalendarTodayOutlinedIcon sx={{ fontSize: 18, color: "#3b5fc0" }} />,
    title: "Upload CSV File",
    desc: "Upload LinkedIn profiles via CSV.",
    link: "Download Sample",
  },
  {
    key: "lookalike",
    icon: <PeopleOutlineIcon sx={{ fontSize: 18, color: "#3b5fc0" }} />,
    title: "Lookalike Audience",
    desc: "Upload your best profiles, let AI find their lookalikes.",
    link: null,
  },
  {
    key: "webhook",
    icon: <LinkedInIcon sx={{ fontSize: 20, color: "#3b5fc0" }} />,
    title: "Inbound Webhook",
    desc: "Sync leads from zapier, n8n make in real time",
    link: null,
  },
];

const CreateCampaignPage: React.FC<Props> = ({ mode, onClose }) => {
  const isDark = mode === "dark";
  const bg = isDark ? "#0f172a" : "#F8F8F8";
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const textColor = isDark ? "#f1f5f9" : "#1e293b";
  const subText = isDark ? "#94a3b8" : "#64748b";
  const borderColor = isDark ? "#334155" : "#e2e8f0";

  const [activeStep] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState<ImportMethod>(null);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [lookalikeModalOpen, setLookalikeModalOpen] = useState(false);
  const [lookalikeView, setLookalikeView] = useState<"empty" | "list">("empty");
  const [selectedList, setSelectedList] = useState<string | null>("founder");
  const isMethodSelected = selectedMethod !== null;
  const sectionDotDone = isMethodSelected;

  return (
    <div
      className="flex flex-col h-[calc(100vh-64px)]"
      style={{ background: bg }}
    >
      {/* Stepper */}
<div
  className={`flex items-center mx-6 mt-6 rounded-xl border min-h-16 overflow-auto ${isDark ? "border-gray-700 bg-[#1e293b]" : "border-gray-300 bg-white"}`}
  style={{ borderColor }}
>
  {STEPS.map((step, idx) => {
    const isActive = idx === activeStep;
    const isPast = idx < activeStep;

    return (
      <React.Fragment key={step.label}>
        <div
          className={`flex items-center gap-2 px-6 py-3 flex-1 transition-all cursor-pointer`}
        >
          <span
            className={`flex items-center justify-center w-10 h-10 rounded-lg ${isActive ? "bg-blue-600 text-white" : "bg-transparent text-[#5E5873]"}`}
          >
            {step.icon}
          </span>

          <span
            className="text-sm font-medium whitespace-nowrap"
          >
            {step.label}
          </span>
        </div>

        {idx < STEPS.length - 1 && (
          <div className="flex items-center px-2">
            <ChevronRightIcon
              sx={{
                fontSize: 18,
                color: "#cbd5e1",
              }}
            />
          </div>
        )}
      </React.Fragment>
    );
  })}
</div>

      <div className="flex mt-6 mx-6 gap-0">
        <div
          className="flex flex-col items-center pt-3 mr-3"
          style={{ width: 20 }}
        >
          <div
            className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
            style={{
              borderColor: sectionDotDone ? "#22c55e" : "#2563eb",
              background: sectionDotDone ? "#22c55e" : "transparent",
            }}
          >
            {sectionDotDone && (
              <CheckIcon sx={{ fontSize: 10, color: "#fff" }} />
            )}
          </div>
          <div
            className="flex-1 w-px mt-1"
            style={{ background: borderColor }}
          />
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div
            className="rounded-xl border overflow-hidden"
            style={{ background: cardBg, borderColor }}
          >
            <div
              className="flex items-center justify-between px-5 py-3.5 border-b"
              style={{ borderColor }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="text-sm font-semibold"
                  style={{ color: textColor }}
                >
                  Choose Import Method
                </span>
                {selectedMethod === "csv" && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: isDark ? "#1e3a5f" : "#dbeafe",
                      color: "#2563eb",
                    }}
                  >
                    Step 1 of 2
                  </span>
                )}
              </div>
              <KeyboardArrowUpIcon sx={{ fontSize: 18, color: subText }} />
            </div>

            <div className="p-4 grid lg:grid-cols-4 grid-cols-2 gap-3 overflow-auto">
              {IMPORT_OPTIONS.map((opt) => {
                const isSelected = selectedMethod === opt.key;
                const isOther = selectedMethod !== null && !isSelected;
                return (
                  <div
                    key={opt.key}
                    onClick={() => {
                      setSelectedMethod(opt.key as ImportMethod);
                      if (opt.key === "lookalike") {
                        setLookalikeModalOpen(true);
                      }
                    }}
                    className="relative rounded-xl p-4 border cursor-pointer transition-all"
                    style={{
                      borderColor: isSelected ? "#2563eb" : borderColor,
                      background: isSelected
                        ? isDark
                          ? "#1e3a5f"
                          : "#f0f5ff"
                        : cardBg,
                      opacity: isOther ? 0.5 : 1,
                    }}
                  >
                    {isSelected && (
                      <div
                        className="absolute top-2 right-2 w-5 h-5 rounded flex items-center justify-center"
                        style={{ background: "#2563eb" }}
                      >
                        <CheckIcon sx={{ fontSize: 12, color: "#fff" }} />
                      </div>
                    )}
                    <div className="mb-3">{opt.icon}</div>
                    <p
                      className="text-sm font-bold m-0"
                      style={{ color: isOther ? subText : textColor }}
                    >
                      {opt.title}
                    </p>
                    <p className="text-xs mt-1 m-0" style={{ color: subText }}>
                      {opt.desc}{" "}
                      {opt.link && (
                        <span
                          className="cursor-pointer"
                          style={{ color: "#2563eb" }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {opt.link}
                        </span>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LinkedIn URL Section */}
          {selectedMethod === "linkedin" && (
            <div className="flex gap-0 relative">
              <div
                className="flex flex-col items-center pt-3 mr-3 absolute -left-8"
                style={{ width: 20 }}
              >
                <div
                  className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                  style={{ borderColor: "#2563eb" }}
                />
              </div>
              <div
                className="flex-1 rounded-xl border overflow-hidden"
                style={{ background: cardBg, borderColor }}
              >
                <div
                  className="flex items-center justify-between px-5 py-3.5 border-b"
                  style={{ borderColor }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: textColor }}
                  >
                    Paste LinkedIn Search URL
                  </span>
                  <KeyboardArrowUpIcon sx={{ fontSize: 18, color: subText }} />
                </div>
                <div className="p-4">
                  <div
                    className="rounded-xl border p-4"
                    style={{
                      borderColor,
                      background: isDark ? "#0f172a" : "#f8fafc",
                    }}
                  >
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <div
                        className="flex items-center gap-1.5 flex-wrap text-sm"
                        style={{ color: subText }}
                      >
                        <LinkedInIcon sx={{ fontSize: 18, color: "#3b5fc0" }} />
                        <span>Find your target audience with</span>
                        <span
                          className="font-semibold cursor-pointer"
                          style={{ color: "#2563eb" }}
                        >
                          LinkedIn Search
                        </span>
                        <span>or</span>
                        <span
                          className="font-semibold cursor-pointer"
                          style={{ color: "#2563eb" }}
                        >
                          Sales Navigator
                        </span>
                        <span>or</span>
                        <span
                          className="font-semibold cursor-pointer"
                          style={{ color: "#2563eb" }}
                        >
                          Post URL
                        </span>
                        <span>or</span>
                        <span
                          className="font-semibold cursor-pointer"
                          style={{ color: "#2563eb" }}
                        >
                          Group URL
                        </span>
                      </div>
                      <div
                        className="flex items-center gap-1 text-xs cursor-pointer flex-shrink-0"
                        style={{ color: "#2563eb" }}
                      >
                        <InfoOutlinedIcon sx={{ fontSize: 14 }} />
                        Search Guide
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <input
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        placeholder="https://www.linkedin.com/search/results/people/?keywords="
                        className="flex-1 px-3 py-2 rounded-lg text-sm outline-none border"
                        style={{
                          background: cardBg,
                          color: textColor,
                          borderColor,
                          fontFamily: "Plus Jakarta Sans",
                        }}
                      />
                      <button
                        className="px-5 py-2 rounded-lg text-sm font-semibold text-white flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)",
                        }}
                      >
                        Validate
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#2563eb" }}
                      />
                      <span className="text-xs" style={{ color: subText }}>
                        Paste the search URL directly from LinkedIn
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CSV Upload Section */}
          {selectedMethod === "csv" && (
            <div className="flex gap-0 relative">
              <div
                className="flex flex-col items-center pt-3 absolute -left-8 mr-3"
                style={{ width: 20 }}
              >
                <div
                  className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                  style={{ borderColor: "#2563eb" }}
                />
              </div>
              <div
                className="flex-1 rounded-xl border overflow-hidden"
                style={{ background: cardBg, borderColor }}
              >
                <div
                  className="flex items-center justify-between px-5 py-3.5 border-b"
                  style={{ borderColor }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: textColor }}
                    >
                      Upload CSV File
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: isDark ? "#1e3a5f" : "#dbeafe",
                        color: "#2563eb",
                      }}
                    >
                      Step 1 of 2
                    </span>
                  </div>
                  <KeyboardArrowUpIcon sx={{ fontSize: 18, color: subText }} />
                </div>
                <div className="p-4">
                  <div
                    className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-12 cursor-pointer transition-colors"
                    style={{
                      borderColor: isDragging ? "#2563eb" : "#93c5fd",
                      background: isDragging
                        ? isDark
                          ? "#1e3a5f"
                          : "#eff6ff"
                        : "transparent",
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      const f = e.dataTransfer.files[0];
                      if (f) setUploadedFile(f);
                    }}
                    onClick={() =>
                      document.getElementById("csv-input")?.click()
                    }
                  >
                    <FileUploadOutlinedIcon
                      sx={{ fontSize: 28, color: "#3b5fc0", mb: 1 }}
                    />
                    <p
                      className="text-sm font-semibold m-0"
                      style={{ color: "#2563eb" }}
                    >
                      {uploadedFile
                        ? uploadedFile.name
                        : "Drag a File or click a browse"}
                    </p>
                    <p className="text-xs mt-1 m-0" style={{ color: subText }}>
                      File with up to 100 rows works best
                    </p>
                    <input
                      id="csv-input"
                      type="file"
                      accept=".csv"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setUploadedFile(f);
                      }}
                    />
                  </div>
                  <div
                    className="flex items-center gap-1.5 mt-3 cursor-pointer"
                    style={{ color: subText }}
                  >
                    <CloudDownloadOutlinedIcon sx={{ fontSize: 16 }} />
                    <span className="text-xs">Download a sample file</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Lookalike Section */}
          {lookalikeModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div
                className="max-w-[720px] w-[96%] rounded-2xl overflow-hidden shadow-xl"
                style={{ background: cardBg }}
              >
                {/* Header */}
                <div
                  className="flex justify-between items-center px-6 py-4 border-b"
                  style={{ borderColor }}
                >
                  <div>
                    <h2
                      className="text-lg font-semibold"
                      style={{ color: textColor }}
                    >
                      Lookalikes
                    </h2>
                    <p className="text-sm" style={{ color: subText }}>
                      Select a lookalike list for this campaign
                    </p>
                  </div>
                  <button
                    onClick={() => setLookalikeModalOpen(false)}
                    className="text-xl"
                    style={{ color: subText }}
                  >
                    ✕
                  </button>
                </div>

                {/* Body */}
                <div>
                  {lookalikeView === "empty" && (
                    <div className="flex flex-col items-center justify-center py-20">
                      <h3
                        className="text-2xl font-semibold mb-2"
                        style={{ color: textColor }}
                      >
                        You don’t have any leads
                      </h3>
                      <p className="text-sm mb-6" style={{ color: subText }}>
                        Create a lead list to start running campaigns
                      </p>

                      <button
                        onClick={() => setLookalikeView("list")}
                        className="px-6 py-2 rounded-lg text-white font-medium"
                        style={{
                          background:
                            "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)",
                        }}
                      >
                        Create a List
                      </button>
                    </div>
                  )}

                  {lookalikeView === "list" && (
                    <div className="p-6 space-y-4">
                      <div
                        className="border rounded-xl p-4 flex justify-between items-center"
                        style={{ borderColor }}
                      >
                        <div>
                          <p
                            className="font-medium"
                            style={{ color: textColor }}
                          >
                            Founder
                          </p>
                          <p className="text-sm" style={{ color: subText }}>
                            1000+ Users in the List
                          </p>
                        </div>
                        <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
                          ✓
                        </div>
                      </div>

                      <div
                        className="border rounded-xl p-4 flex justify-between items-center"
                        style={{ borderColor }}
                      >
                        <div>
                          <p
                            className="font-medium"
                            style={{ color: textColor }}
                          >
                            Tech Profiles
                          </p>
                          <p className="text-sm" style={{ color: subText }}>
                            1000+ Users in the List
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <button className="text-blue-600">Add New</button>
                      </div>

                      <div
                        className="flex justify-end gap-3 pt-6 border-t"
                        style={{ borderColor }}
                      >
                        <button
                          onClick={() => setLookalikeView("empty")}
                          className="px-4 py-2 rounded-lg bg-gray-200 text-black text-sm"
                        >
                          Cancel
                        </button>
                        <button
                          className="px-6 py-2 rounded-lg text-white text-sm"
                          style={{
                            background:
                              "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)",
                          }}
                        >
                          Select List
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Webhook Section */}
          {selectedMethod === "webhook" && (
            <div className="flex gap-0 relative">
              <div
                className="flex flex-col items-center absolute -left-8 pt-3 mr-3"
                style={{ width: 20 }}
              >
                <div
                  className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                  style={{ borderColor: "#2563eb" }}
                />
              </div>
              <div
                className="flex-1 rounded-xl border overflow-hidden"
                style={{ background: cardBg, borderColor }}
              >
                <div
                  className="flex items-center justify-between px-5 py-3.5 border-b"
                  style={{ borderColor }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: textColor }}
                  >
                    Inbound Webhook URL
                  </span>
                  <KeyboardArrowUpIcon sx={{ fontSize: 18, color: subText }} />
                </div>
                <div className="p-4">
                  <div
                    className="rounded-xl border p-4"
                    style={{
                      borderColor,
                      background: isDark ? "#0f172a" : "#f8fafc",
                    }}
                  >
                    <p className="text-sm m-0 mb-3" style={{ color: subText }}>
                      Use this webhook URL to send leads from Zapier, n8n, or
                      Make in real time.
                    </p>
                    <div
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-mono"
                      style={{
                        borderColor,
                        background: cardBg,
                        color: "#2563eb",
                      }}
                    >
                      https://app.example.com/webhook/abc-123-xyz
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#2563eb" }}
                      />
                      <span className="text-xs" style={{ color: subText }}>
                        Copy and paste this URL into your automation tool
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end px-6 py-5 mt-auto">
        <button
          className="px-6 py-2 text-sm font-semibold rounded-lg text-white"
          style={{
            background:
              "linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%)",
            opacity: isMethodSelected ? 1 : 0.6,
            cursor: isMethodSelected ? "pointer" : "not-allowed",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CreateCampaignPage;
