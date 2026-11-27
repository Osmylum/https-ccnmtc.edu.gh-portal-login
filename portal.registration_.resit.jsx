import { createFileRoute } from "@tanstack/react-router";
import ResitPanel from "@/components/portal/ResitPanel";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/registration_/resit")({
  head: () => ({ meta: [{ title: "Resit Registration — CCNMTC Students' Portal" }] }),
  component: ResitPage,
});

function ResitPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <ResitPanel courses={session.resitCourses || []} />;
}
