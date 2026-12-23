import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Lock, PencilLine, Search, TrendingUp } from "lucide-react";
import { OfferingCard } from "@/components/OfferingCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { serviceOfferings } from "@/data/offerings";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business } from "@/data/business";

export const Route = createFileRoute("/services")({
  component: Services,
  head: () => ({ meta: [
    { title: "Insurance & Financial Services | Suraiya Financial Corporation" },
    { name: "description", content: "Explore 14 insurance and financial offerings from Suraiya Financial Corporation in Kalyan West." },
  ], links: [{ rel: "canonical", href: "/services" }] }),
});

const steps = [
  [Search, "Understand", "Understand your financial goals."],
  [PencilLine, "Plan", "Build a suitable financial strategy."],
  [Lock, "Protect", "Focus on financial security."],
  [TrendingUp, "Grow", "Work toward long-term financial goals."],
] as const;
function Services() {
  return <>
    <Breadcrumbs crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]} />
    <section className="page-hero section-ink"><div className="container page-hero-inner"><div className="page-hero-copy">
      <p className="section-kicker light-kicker">Suraiya Financial Corporation</p><h1>Insurance &amp; <em>Financial Services.</em></h1>
      <p className="page-hero-sub">Explore our insurance, savings and investment offerings. Open any service for details or send an enquiry on WhatsApp.</p>
    </div></div></section>
    <section className="section section-light" id="explore-services"><div className="container">
      <div className="section-heading centered-heading"><p className="section-kicker">Our Offerings</p><h2>Insurance &amp; <em>Financial Services.</em></h2></div>
      <div className="offering-grid">{serviceOfferings.map(service => <OfferingCard key={service.slug} service={service} />)}</div>
    </div></section>
    <section className="section section-light"><div className="container"><div className="section-heading centered-heading"><p className="section-kicker">Our Approach</p><h2>How We <em>Help You.</em></h2></div>
      <div className="process-steps">{steps.map(([Icon, name, desc], i) => <article className="process-step" key={name}><div className="process-icon-ring"><Icon size={26}/></div><div className="process-num">0{i+1}</div><h3 className="process-label">{name}</h3><p className="process-desc">{desc}</p></article>)}</div>
    </div></section>
    <section className="section section-navy"><div className="container final-cta-inner"><div><p className="section-kicker light-kicker">Advisor Recruitment</p><h2>Explore Health &amp; Life Insurance Careers</h2><p>Learn about advisor opportunities and training support.</p></div><Link to="/careers" className="gold-button">Explore Careers <ArrowUpRight/></Link><a className="gold-button" href={`https://wa.me/91${business.phone}?text=${encodeURIComponent("Hello Suraiya Financial Corporation, I would like to enquire about advisor recruitment.")}`}><WhatsAppIcon/> Enquire on WhatsApp</a></div></section>
  </>;
}
