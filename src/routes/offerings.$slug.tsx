import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { OfferingEnquiry } from "@/components/OfferingCard";
import { serviceOfferings } from "@/data/offerings";
import { business } from "@/data/business";

export const Route = createFileRoute("/offerings/$slug")({
  loader: ({ params }) => {
    const service = serviceOfferings.find(item => item.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name || "Service"} | ${business.name}` }] }),
  component: OfferingPage,
});

function OfferingPage() {
  const service = Route.useLoaderData();

  return <>
    <section className="page-hero section-ink"><div className="container page-hero-inner">
      <div className="page-hero-copy">
        <p className="section-kicker light-kicker">Financial Services</p>
        <h1>{service.name}</h1><p className="page-hero-sub">{service.description}</p>
        <OfferingEnquiry service={service} />
      </div>
      <div className="offering-art detail-art"><img className="offering-photo" src={service.photo} alt={`${service.name} illustration`} /></div>
    </div></section>
    <section className="section section-light"><div className="container">
      <h2>About {service.name}</h2>
      <p className="offering-page-text">{service.description} Contact {business.name} to discuss available options, eligibility and applicable terms.</p>
      <OfferingEnquiry service={service} />
      <p className="offering-page-text"><Link to="/services">Explore all services →</Link></p>
    </div></section>
  </>;
}
