import { createFileRoute } from "@tanstack/react-router";
import TransactionsTable from "@/components/portal/TransactionsTable";
import usePortalSession from "@/lib/usePortalSession";

export const Route = createFileRoute("/portal/payments_/transactions")({
  head: () => ({ meta: [{ title: "Transactions — CCNMTC Students' Portal" }] }),
  component: TransactionsPage,
});

function TransactionsPage() {
  const session = usePortalSession();
  if (!session) return null;

  return <TransactionsTable transactions={session.transactions || []} />;
}
