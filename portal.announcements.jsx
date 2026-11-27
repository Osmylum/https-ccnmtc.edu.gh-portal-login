import { createFileRoute } from "@tanstack/react-router";
import AlertPanel from "@/components/portal/AlertPanel";

export const Route = createFileRoute("/portal/announcements")({
  head: () => ({ meta: [{ title: "Announcements — CCNMTC Students' Portal" }] }),
  component: AnnouncementsPage,
});

function AnnouncementsPage() {
  return <AlertPanel>NO Announcements</AlertPanel>;
}
