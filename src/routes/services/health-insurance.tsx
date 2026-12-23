import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/health-insurance")({
  beforeLoad: () => { throw redirect({ to: "/offerings/$slug", params: { slug: "health-insurance" } }); },
});
