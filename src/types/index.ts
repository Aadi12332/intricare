export type ThemeMode = "light" | "dark";

export interface User {
  name: string;
  role: string;
  email: string;
  avatar: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: "active" | "paused" | "draft";
  type: string;
  createdAt: string;
}
