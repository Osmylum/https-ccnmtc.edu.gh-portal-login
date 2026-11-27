import { useState } from "react";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import PortalSidebar from "@/components/portal/PortalSidebar";
import PortalTopbar from "@/components/portal/PortalTopbar";
import usePortalSession from "@/lib/usePortalSession";
import { SESSION_KEY } from "@/lib/portalSession";

export const Route = createFileRoute("/portal")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dashboard — CCNMTC Students' Portal" },
      {
        name: "description",
        content: "Nursing and Midwifery Training College, Cape Coast students' portal.",
      },
    ],
  }),
  component: PortalLayout,
});

function PortalLayout() {
  const navigate = useNavigate();
  const session = usePortalSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    navigate({ to: "/", replace: true });
  };

  if (!session) {
    return (
      <div className="grid min-h-screen place-items-center bg-white">
        <Loader2 className="h-6 w-6 animate-spin text-[#7084d5]" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-white font-sans">
      <PortalSidebar onLogout={handleLogout} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <PortalTopbar onMenu={() => setSidebarOpen((value) => !value)} />
        <main className="flex-1 px-3 py-5 sm:px-6">
          <Outlet />
        </main>
        <footer className="px-4 py-5 text-[11px] text-[#999] sm:px-8">
          © 2026 Nursing and Midwifery Training College, Cape Coast
        </footer>
      </div>
    </div>
  );
}
