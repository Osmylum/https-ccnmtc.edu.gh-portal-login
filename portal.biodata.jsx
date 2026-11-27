import { createFileRoute } from "@tanstack/react-router";
import BiodataForm from "@/components/portal/BiodataForm";
import usePortalSession from "@/lib/usePortalSession";
import { formatSlashDate } from "@/lib/portalFormat";

export const Route = createFileRoute("/portal/biodata")({
  head: () => ({ meta: [{ title: "Bio Data — CCNMTC Students' Portal" }] }),
  component: BiodataPage,
});

function BiodataPage() {
  const session = usePortalSession();
  if (!session) return null;

  const student = { ...session.student, date_of_birth_display: formatSlashDate(session.student.date_of_birth) };
  return <BiodataForm student={student} />;
}
