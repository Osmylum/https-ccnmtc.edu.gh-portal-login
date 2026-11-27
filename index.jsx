import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import Crest from "@/components/portal/Crest";
import LoginCard from "@/components/portal/LoginCard";
import EnquiryPanel from "@/components/portal/EnquiryPanel";
import { SESSION_KEY } from "@/lib/portalSession";
import { portalLogin } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Students' Portal — CCNMTC Cape Coast" },
      {
        name: "description",
        content:
          "Sign in to the Nursing and Midwifery Training College, Cape Coast students' portal.",
      },
    ],
  }),
  component: PortalLoginPage,
});

function PortalLoginPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [rememberedUsername, setRememberedUsername] = useState("");

  useEffect(() => {
    setRememberedUsername(localStorage.getItem("portal_username") || "");
  }, []);

  const handleLogin = async ({ username, password, remember }) => {
    setSubmitting(true);
    setError("");
    try {
      const result = await portalLogin({ data: { username, password } });

      if (!result?.ok) {
        setError(
          result?.reason === "no_record"
            ? "This username is not registered for the current semester. Please contact the ICT office."
            : "Incorrect username or password. Please check the details on your admission letter and try again."
        );
        return;
      }

      sessionStorage.setItem(SESSION_KEY, JSON.stringify(result.session));
      if (remember) localStorage.setItem("portal_username", username.trim().toUpperCase());
      else localStorage.removeItem("portal_username");

      navigate({ to: "/portal" });
    } catch {
      setError("We could not reach the portal. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <main className="mx-auto w-full max-w-[1000px] flex-1 px-5 pt-10 sm:pt-11">
        <div className="flex justify-center">
          <Crest className="h-[150px] w-[150px] sm:h-[200px] sm:w-[200px]" />
        </div>

        <h1 className="mt-4 text-center text-[16px] font-bold leading-snug text-[#333] sm:text-[19px]">
          NURSING AND MIDWIFERY TRAINING COLLEGE - CAPE COAST
        </h1>

        <div className="mx-auto mt-9 grid max-w-[840px] gap-10 sm:grid-cols-[1.08fr_0.92fr] sm:gap-14">
          <LoginCard
            onSubmit={handleLogin}
            submitting={submitting}
            error={error}
            defaultUsername={rememberedUsername}
          />
          <EnquiryPanel />
        </div>
      </main>

      <footer className="px-5 py-6 text-[11px] text-[#999] sm:px-8">
        © 2026 NMTC Students&apos; Portal
      </footer>
    </div>
  );
}
