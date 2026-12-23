import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/personal-loan")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
