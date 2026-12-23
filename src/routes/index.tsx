import { RecruitmentCards } from "@/components/RecruitmentCards";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { serviceOfferings } from "@/data/offerings";
import { OfferingCard } from "@/components/OfferingCard";
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CarFront,
  Check,
  ChevronDown,
  CircleDollarSign,
  GraduationCap,
  HandCoins,
  HeartPulse,
  House,
  Landmark,
  LineChart,
  MapPin,
  Menu,
  Phone,
  PiggyBank,
  Presentation,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
const advisorImage = "/advisor.webp";
import { ImageLightbox } from "@/components/ImageLightbox";
import { suppliedGalleryImages } from "@/data/galleryImages";


export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Suraiya Financial Corporation | Financial Expert & Wealth Planner in Kalyan West" },
      {
        name: "description",
        content:
          "Insurance and financial services from Suraiya Financial Corporation in Kalyan West, including health, life, motor, travel insurance, mutual funds and fixed deposits.",
      },
      { property: "og:title", content: "Suraiya Financial Corporation | Financial Expert & Wealth Planner" },
      {
        property: "og:description",
        content: "Plan with clarity. Protect what matters. Build lasting wealth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});


const phone = "9619221117";
const whatsappUrl = `https://wa.me/91${phone}?text=Hello+Suraiya+Financial+Corporation%2C+I+would+like+to+discuss+my+financial+planning+requirements.`;

const trustItems = [
  { title: "Financial Guidance", text: "Personalized strategies for your goals", icon: Target },
  { title: "Wealth Security", text: "Protecting your family's financial future", icon: ShieldCheck },
  { title: "Smart Planning", text: "Clear and practical financial solutions", icon: Calculator },
  { title: "Long-Term Growth", text: "Strategies for sustainable wealth creation", icon: LineChart },
];

const whyItems = [
  ["Personalized Guidance", "Solutions based on individual goals and circumstances."],
  ["Clear Communication", "Financial concepts explained in simple language."],
  ["Goal-Based Planning", "Focus on real-life financial objectives."],
  ["Family Security", "Planning focused on protecting what matters most."],
  ["Long-Term Perspective", "Think beyond today's financial decisions."],
  ["Financial Awareness", "Build better understanding of money and financial products."],
];

const formServices = serviceOfferings.map((service) => service.name);

function Index() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* HERO */}
      <section id="home" className="brand-hero">
        <div className="container brand-hero-grid">
          <div className="brand-hero-copy">
            <p className="brand-hero-kicker"><span /> Suraiya Financial Corporation</p>
            <h1>Plan with clarity.<br /><em>Protect what matters.</em></h1>
            <p className="brand-hero-lede">Explore insurance and financial solutions for your family, your goals and your future.</p>
            <div className="brand-hero-actions">
              <Link to="/contact" className="brand-primary">Book a Consultation <ArrowUpRight /></Link>
              <Link to="/services" className="brand-secondary">Explore Services <ArrowRight /></Link>
            </div>
            <div className="brand-hero-contact">
              <a href={`tel:${phone}`}><Phone /> {phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a>
            </div>
          </div>
          <div className="brand-hero-art" aria-label="Suraiya Financial Corporation">
            <div className="hero-art-grid" aria-hidden="true" />
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
            <svg className="hero-art-line" viewBox="0 0 480 330" fill="none" aria-hidden="true">
              <path d="M12 284 L92 237 L153 249 L226 175 L285 193 L361 102 L415 117 L468 42" />
            </svg>
            <img className="hero-real-logo" src="/brand-logo.png" alt="Suraiya Financial Corporation logo" />
            <div className="hero-art-location"><MapPin /> Kalyan West</div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section id="trust" className="trust-strip" aria-label="Our approach">
        <div className="container trust-grid">
          {trustItems.map(({ title, text, icon: Icon }) => (
            <div className="trust-item" key={title} data-reveal>
              <Icon />
              <span><strong>{title}</strong><small>{text}</small></span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section id="about" className="section section-light about-section">
        <div className="container about-grid">
          <div className="about-photo-frame" data-reveal>
            <img src={advisorImage} alt="Suraiya Financial Corporation, financial expert and wealth security planner" width={1440} height={1088} loading="lazy" />
            <div className="photo-caption"><span className="gold-rule" /><span><strong>Suraiya Financial Corporation</strong><small>Financial Expert &amp; Wealth Security Planner</small></span></div>
          </div>
          <div className="about-copy" data-reveal>
            <p className="section-kicker">Financial expert</p>
            <h2>Your Financial Future Deserves <em>a Better Plan.</em></h2>
            <p className="section-intro">Money decisions feel different when they connect to the people and dreams you care about.</p>
            <p>Suraiya Financial Corporation helps individuals and families understand financial products, protect their income, plan for important life goals and create long-term wealth. Every conversation starts with where you are today—and is shaped around where you want to go.</p>
            <div className="about-points">
              {['Family protection', 'Goal-based planning', 'Retirement preparedness', 'Wealth creation'].map((point) => <span key={point}><Check /> {point}</span>)}
            </div>
            <Button asChild className="dark-button"><Link to="/about">About Suraiya Financial Corporation <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      <section className="section section-light" id="business-services">
        <div className="container">
          <div className="section-heading centered-heading"><p className="section-kicker">Our Offerings</p><h2>Insurance &amp; <em>Financial Services.</em></h2></div>
          <div className="offering-grid">{serviceOfferings.map(service => <OfferingCard key={service.slug} service={service} />)}</div>
          <div className="hero-actions"><Link to="/contact" className="gold-button">Enquire about services <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="section section-light" id="advisor-recruitment">
        <div className="container">
          <div className="section-heading centered-heading">
            <p className="section-kicker">Careers</p>
            <h2>Advisor <em>Recruitment.</em></h2>
            <p>Explore health and life insurance advisor opportunities.</p>
          </div>
          <RecruitmentCards showLink />
        </div>
      </section>

      {/* WEALTH CREATION */}
      <section className="wealth-section">
        <div className="container wealth-grid">
          <div className="wealth-copy" data-reveal>
            <p className="section-kicker light-kicker">SIP wealth creation</p>
            <h2>Build Wealth With <br /><em>Discipline,</em><br />Not Guesswork.</h2>
            <p>Systematic investing can help you build a consistent money habit and keep long-term goals in view. Monthly investment, time, and the power of compounding work together to help create meaningful wealth over the long term.</p>
            <Button asChild className="gold-button"><Link to="/offerings/$slug" params={{ slug: "mutual-funds" }}>Explore Mutual Funds <ArrowUpRight /></Link></Button>
            <small className="disclaimer">Investments are subject to market risks. Past performance is not indicative of future results.</small>
          </div>
          <div className="wealth-visual" data-reveal aria-label="Illustration of disciplined investing leading to long-term wealth">
            <div className="wealth-visual-label label-monthly"><CircleDollarSign /><span>Monthly<br /><strong>Investment</strong></span></div>
            <div className="wealth-visual-label label-compound"><BarChart3 /><span>Power of<br /><strong>Compounding</strong></span></div>
            <div className="wealth-visual-label label-goal"><Award /><span>Long-term<br /><strong>Wealth</strong></span></div>
            <div className="wealth-curve"><span /><span /><span /><span /><span /><span /></div>
            <div className="wealth-axis"><span>Start</span><span>Consistency</span><span>Time</span><span>Goals</span></div>
          </div>
        </div>
      </section>

      {/* LIFE GOALS TIMELINE */}
      <section className="section section-light goals-section">
        <div className="container">
          <div className="section-heading centered-heading" data-reveal><p className="section-kicker">Your bigger picture</p><h2>One Financial Plan. <em>Multiple Life Goals.</em></h2><p>Financial planning should connect today's income with tomorrow's goals.</p></div>
          <div className="timeline" data-reveal>
            {[
              ['Today', 'Financial Protection', ShieldCheck],
              ['Family', 'Child Education', GraduationCap],
              ['Lifestyle', 'Home & Vehicle', House],
              ['Future', 'Retirement', Landmark],
            ].map(([title, text, Icon]) => {
              const GoalIcon = Icon as LucideIcon;
              return <div className="goal-step" key={title as string}><div className="timeline-icon"><GoalIcon /></div><span>{title as string}</span><strong>{text as string}</strong></div>;
            })}
          </div>
        </div>
      </section>

      {/* WHY SURAIYA FINANCIAL CORPORATION */}
      <section id="why-us" className="section section-ink why-section">
        <div className="container">
          <div className="section-heading centered-heading light-heading" data-reveal><p className="section-kicker light-kicker">The Suraiya Financial Corporation difference</p><h2>Why Choose a Financial<br /><em>Planning Partner?</em></h2></div>
          <div className="why-grid">
            {whyItems.map(([title, text], index) => <div className="why-item" key={title} data-reveal><span className="why-index">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight /></div>)}
          </div>
        </div>
      </section>

      {/* FINANCIAL LITERACY */}
      <section className="event-section">
        <div className="container event-banner" data-reveal>
          <div className="event-copy"><p className="section-kicker light-kicker">Financial literacy events</p><h2>Make Better<br /><em>Financial Decisions.</em></h2><p>Financial literacy can change the way you save, invest, protect and plan for the future. Knowledge is the foundation of every good financial decision.</p><Button asChild className="light-button"><Link to="/services">Explore Our Offerings <ArrowUpRight /></Link></Button></div>
          <div className="event-visual" aria-hidden="true"><div className="event-ring ring-one" /><div className="event-ring ring-two" /><Presentation /><span className="event-stat stat-one">Clarity</span><span className="event-stat stat-two">Confidence</span><span className="event-stat stat-three">Action</span></div>
        </div>
      </section>

      {/* SERVICE & CHARGES SECTION */}
      <section className="section section-light" aria-labelledby="service-charges-heading">
        <div className="container">
          <div className="section-heading centered-heading" data-reveal>
            <p className="section-kicker">Our Gallery</p>
            <h2 id="service-charges-heading">Gallery &amp; <em>Recognition.</em></h2>
            <p>Explore our service posters, career opportunities and recognition photos. Open any image to view it in full.</p>
          </div>
          <div data-reveal>
            <ImageLightbox images={[...serviceOfferings.map(({ slug, name }) => ({ src: `/offering-images/${slug}.webp`, label: name })), ...suppliedGalleryImages]} />
          </div>
          <div className="text-center" style={{ marginTop: "3rem" }} data-reveal>
            <Button asChild className="gold-button" size="lg">
              <a href="/gallery">View Full Gallery</a>
            </Button>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS PREVIEW */}


      {/* FINAL CTA */}
      <section className="final-cta" aria-label="Book a consultation">
        <div className="container final-cta-inner" data-reveal>
          <div>
            <p className="section-kicker light-kicker">Your next chapter starts here</p>
            <h2>Your Financial Future Starts<br /><em>With One Conversation.</em></h2>
            <p>Let's understand your goals and explore suitable financial solutions for your future.</p>
          </div>
          <div className="final-actions">
            <Button asChild className="gold-button"><Link to="/contact">Book a Consultation <ArrowUpRight /></Link></Button>
            <Button asChild variant="outline" className="light-outline"><a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp Us</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}