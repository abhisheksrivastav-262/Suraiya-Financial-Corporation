import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/education-loan")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
