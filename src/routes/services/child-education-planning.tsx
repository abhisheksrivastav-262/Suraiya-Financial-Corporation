import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/child-education-planning")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
