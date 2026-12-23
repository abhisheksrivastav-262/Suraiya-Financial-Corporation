import { createFileRoute, Link } from "@tanstack/react-router";
import { RecruitmentCards } from "@/components/RecruitmentCards";
import { business } from "@/data/business";

export const Route = createFileRoute("/careers")({
  component: Careers,
  head: () => ({ meta: [
    { title: "Advisor Recruitment | Suraiya Financial Corporation" },
    { name: "description", content: "Enquire about health and life insurance advisor opportunities with Suraiya Financial Corporation." },
  ] }),
});

function Careers() {
  return <>
    <section className="page-hero section-ink"><div className="container page-hero-copy">
      <p className="section-kicker light-kicker">Careers</p>
      <h1>Advisor <em>Recruitment.</em></h1>
      <p className="page-hero-sub">Explore health and life insurance advisor opportunities with {business.name}.</p>
    </div></section>
    <section className="section section-light"><div className="container">
      <div className="section-heading centered-heading"><p className="section-kicker">Open Enquiries</p>
        <h2>Explore Advisor Opportunities</h2>
        <p>Choose a role to share your details on WhatsApp and ask about eligibility, training and next steps.</p>
      </div>
      <RecruitmentCards />
      <p className="offering-page-text"><Link to="/contact">Other contact options →</Link></p>
    </div></section>
  </>;
}
