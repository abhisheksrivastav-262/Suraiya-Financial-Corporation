import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/term-plan")({
  beforeLoad: () => { throw redirect({ to: "/offerings/$slug", params: { slug: "term-insurance" } }); },
});
