import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/retirement-planning")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
