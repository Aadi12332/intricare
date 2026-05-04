import { useState } from "react";
import { ThemeMode } from "../types";

export const useThemeMode = () => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleMode = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  return { mode, toggleMode };
};
