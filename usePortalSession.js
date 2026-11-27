import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { SESSION_KEY } from "@/lib/portalSession";

// Reads the session stored at login; sends the visitor back to the sign-in page when there is none.
export default function usePortalSession() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) {
      navigate({ to: "/", replace: true });
      return;
    }
    try {
      setSession(JSON.parse(raw));
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
      navigate({ to: "/", replace: true });
    }
  }, [navigate]);

  return session;
}
