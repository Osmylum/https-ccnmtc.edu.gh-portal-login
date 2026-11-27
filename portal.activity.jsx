import { createFileRoute } from "@tanstack/react-router";
import ActivityTable from "@/components/portal/ActivityTable";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/activity")({
  head: () => ({ meta: [{ title: "Activity Logs — CCNMTC Students' Portal" }] }),
  component: ActivityPage,
});

function ActivityPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <ActivityTable activities={session.activities || []} />;
}
