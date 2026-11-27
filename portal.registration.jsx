import { createFileRoute } from "@tanstack/react-router";
import RegistrationPanel from "@/components/portal/RegistrationPanel";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/registration")({
  head: () => ({ meta: [{ title: "Main Registration — CCNMTC Students' Portal" }] }),
  component: RegistrationPage,
});

function RegistrationPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <RegistrationPanel student={session.student} courses={session.courses || []} />;
}
