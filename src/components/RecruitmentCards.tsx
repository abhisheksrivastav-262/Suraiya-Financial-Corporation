import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { recruitmentRoles } from "@/data/recruitment";
import { OfferingEnquiry } from "./OfferingCard";

export function RecruitmentCards({ showLink = false }: { showLink?: boolean }) {
  return <div className="recruitment-grid">{recruitmentRoles.map(role =>
    <article className="offering-card" key={role.slug}>
      <div className="offering-art"><img className="offering-photo" src={role.photo} alt="" loading="lazy" /></div>
      <div className="offering-card-body">
        <p className="recruitment-kicker">Advisor Opportunities</p>
        <h3>{role.name}</h3><p>{role.description}</p>
        <OfferingEnquiry service={role} label="Enquire about this role" />
      </div>
    </article>
  )}
  {showLink && <Link className="recruitment-more" to="/careers">Explore careers <ArrowUpRight size={17} /></Link>}
  </div>;
}
