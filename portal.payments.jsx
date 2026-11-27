import { createFileRoute } from "@tanstack/react-router";
import AlertPanel from "@/components/portal/AlertPanel";

export const Route = createFileRoute("/portal/payments")({
  head: () => ({ meta: [{ title: "Payment Items — CCNMTC Students' Portal" }] }),
  component: PaymentsPage,
});

function PaymentsPage() {
  return <AlertPanel>No Payment Items Available Now</AlertPanel>;
}
