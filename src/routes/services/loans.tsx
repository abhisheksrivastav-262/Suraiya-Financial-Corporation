import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/loans")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
