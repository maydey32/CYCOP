import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "./Layouts/AppLayout";

import Dashboard from "./pages/dashboard/dashboard";
import Scans from "./pages/scans/scans";
import Analytics from "./pages/Analysis/Analysis";
import Reports from "./pages/Reports/Reports";
import Findings from "./pages/findings/findings";
import Settings from "./pages/settings/settings";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Navigate to="/dashboard" replace /> },
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/scans", element: <Scans /> },
      { path: "/analytics", element: <Analytics /> },
      { path: "/reports", element: <Reports /> },
      { path: "/findings", element: <Findings /> },
{ path: "/settings", element: <Settings /> },

    ],
  },
]);

export default router;
