import { createFileRoute } from "@tanstack/react-router";
import ResetPasswordPanel from "@/components/portal/ResetPasswordPanel";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/reset-password")({
  head: () => ({ meta: [{ title: "Reset Password — CCNMTC Students' Portal" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <ResetPasswordPanel student={session.student} />;
}
