import { createFileRoute } from "@tanstack/react-router";
import ProfileDetails from "@/components/portal/ProfileDetails";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/")({
  component: DashboardPage,
});

function DashboardPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <ProfileDetails student={session.student} courses={session.courses || []} />;
}
