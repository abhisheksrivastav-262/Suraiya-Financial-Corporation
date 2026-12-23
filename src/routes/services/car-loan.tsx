import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/car-loan")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
