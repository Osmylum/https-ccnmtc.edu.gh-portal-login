import { createFileRoute } from "@tanstack/react-router";
import ResultStatement from "@/components/portal/ResultStatement";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/results")({
  head: () => ({ meta: [{ title: "Statement of Results — CCNMTC Students' Portal" }] }),
  component: ResultsPage,
});

function ResultsPage() {
  const session = usePortalSession();
  if (!session) return null;

  return (
    <div>
      <h2 className="mb-5 text-[15px] font-semibold text-[#333]">Statement of Results</h2>
      <ResultStatement results={session.results || []} />
    </div>
  );
}
