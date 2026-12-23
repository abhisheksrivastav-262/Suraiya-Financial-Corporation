import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/sip-wealth-creation")({
  beforeLoad: () => { throw redirect({ to: "/services" }); },
});
