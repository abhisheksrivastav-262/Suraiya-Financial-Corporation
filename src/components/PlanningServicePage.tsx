import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { planningServices } from "@/data/originalServices";
import { business } from "@/data/business";

export function PlanningServicePage({ slug }: { slug: string }) {
  const service = planningServices.find(([id]) => id === slug);
  if (!service) return null;
  return <>
    <section className="page-hero section-ink"><div className="container page-hero-inner">
      <div className="page-hero-copy"><p className="section-kicker light-kicker">Financial Solutions</p>
        <h1>{service[1]}</h1><p className="page-hero-sub">{service[2]}</p>
        <Link to="/contact" className="gold-button">Book a Consultation <ArrowUpRight /></Link>
      </div><div className="page-hero-icon-wrap"><div className="page-hero-icon-ring"><ShieldCheck /></div></div>
    </div></section>
    <section className="section section-light"><div className="container">
      <h2>About {service[1]}</h2><p>{service[2]}</p>
      <p>Contact {business.name} to discuss available options and your financial goals.</p>
      <Link to="/services">← Explore all services</Link>
    </div></section>
  </>;
}
