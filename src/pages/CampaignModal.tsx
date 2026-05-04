import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import AdvanceImage from "../assets/images/advance.svg";
import StandardImage from "../assets/images/standard.svg";

interface CampaignModalProps {
  onCreateCampaign?: () => void;
}

export default function CampaignModal({ onCreateCampaign }: CampaignModalProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("advanced");

  const handleNext = () => {
    setOpen(false);
    onCreateCampaign?.();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-md
        bg-[linear-gradient(239.27deg,_#8BA6FF_-27.06%,_#3762EE_83.4%)]"
      >
        <AddIcon style={{ fontSize: 18 }} />
        New Campaign
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="max-w-[520px] w-[96%] bg-white rounded-xl shadow-xl p-6">

            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Select Workflow Mode
                </h2>
                <p className="text-sm text-gray-500">
                  Choose how you want your campaign to behave
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="text-gray-400">✕</button>
            </div>

            <div className="space-y-4">

              <div
                onClick={() => setSelected("advanced")}
                className={`p-4 rounded-xl border cursor-pointer transition relative ${
                  selected === "advanced"
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <input type="radio" checked={selected === "advanced"} readOnly />
                      <p className="font-semibold text-gray-800">Advanced Workflow</p>
                      <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full absolute right-0 -top-2 sm:right-[unset] sm:top-[unset] sm:relative">
                        Recommended
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Best for high-volume outreach
                    </p>
                  </div>
                  <img src={AdvanceImage} className="h-[65px]" />
                </div>
              </div>

              <div
                onClick={() => setSelected("standard")}
                className={`p-4 rounded-xl border cursor-pointer transition ${
                  selected === "standard"
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <input type="radio" checked={selected === "standard"} readOnly />
                      <p className="font-semibold text-gray-800">Standard Workflow</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Best for beginners
                    </p>
                  </div>
                  <img src={StandardImage} className="h-[65px]" />
                </div>
              </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-1.5 text-sm rounded-md bg-[#E8E8E8] text-gray-600"
              >
                Close
              </button>

              <button
                onClick={handleNext}
                className="px-4 py-1.5 text-sm rounded-md text-white
                bg-[linear-gradient(239.27deg,_#8BA6FF_-27.06%,_#3762EE_83.4%)]"
              >
                Next
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}