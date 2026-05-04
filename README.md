# Campaign Dashboard

React + TypeScript + Tailwind CSS v3 + Material UI dashboard — image ke jaisa UI.

## Features
- ✅ Collapsible sidebar (icon click se open/close)
- ✅ Light / Dark theme toggle
- ✅ Campaign empty state with illustration
- ✅ New Campaign dialog with form
- ✅ Filter + Search bar
- ✅ Campaign cards grid view
- ✅ MUI + Tailwind hybrid styling

## Setup & Run

```bash
npm install
npm start
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx         # Collapsible sidebar with user card & theme toggle
│   ├── Topbar.tsx          # Header with breadcrumb & user avatar
│   └── EmptyIllustration.tsx  # SVG empty state illustration
├── pages/
│   └── CampaignPage.tsx    # Campaign page with filter, search, cards, dialog
├── hooks/
│   └── useThemeMode.ts     # Theme state hook
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Root layout with sidebar toggle logic
└── index.css               # Tailwind directives + global styles
```

## Tech Stack
- React 18 + TypeScript
- Tailwind CSS v3
- Material UI v5
- Plus Jakarta Sans font
