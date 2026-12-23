import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/financial-literacy")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
