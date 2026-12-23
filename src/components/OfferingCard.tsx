import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { business } from "@/data/business";
import { serviceOfferings } from "@/data/offerings";

type Offering = (typeof serviceOfferings)[number];

export function OfferingEnquiry({ service, label = "Enquire" }: { service: { name: string }; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Hello ${business.name}, I would like to enquire about ${service.name}.`,
      `Name: ${data.get("name")}`, `Mobile: ${data.get("mobile")}`,
      data.get("message") ? `Message: ${data.get("message")}` : "",
    ].filter(Boolean).join("\n");
    window.location.href = `https://wa.me/91${business.phone}?text=${encodeURIComponent(message)}`;
  };
  return <>
    <button type="button" className="offering-enquire" onClick={() => dialog.current?.showModal()}>
      <WhatsAppIcon size={18} /> {label}
    </button>
    <dialog ref={dialog} className="offering-dialog" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="offering-dialog-inner">
        <button type="button" className="offering-close" aria-label="Close enquiry" onClick={() => dialog.current?.close()}><X /></button>
        <p className="offering-dialog-kicker">Enquiry</p>
        <h2>{service.name}</h2>
        <p>Enter your details to prepare a WhatsApp message.</p>
        <form onSubmit={submit}>
          <label>Full name<input name="name" required autoComplete="name" placeholder="Your full name" /></label>
          <label>Mobile number<input name="mobile" type="tel" required autoComplete="tel" placeholder="Your mobile number" /></label>
          <label>Message (optional)<textarea name="message" rows={3} placeholder="How can we help?" /></label>
          <button className="offering-enquire" type="submit"><WhatsAppIcon size={18} /> Continue to WhatsApp</button>
        </form>
      </div>
    </dialog>
  </>;
}

export function OfferingCard({ service }: { service: Offering }) {
  return <article className="offering-card">
    <Link className="offering-art" to="/offerings/$slug" params={{ slug: service.slug }} aria-label={`View ${service.name} details`}>
      <img className="offering-photo" src={service.photo} alt={`${service.name} illustration`} loading="lazy" />
    </Link>
    <div className="offering-card-body">
      <h3><Link to="/offerings/$slug" params={{ slug: service.slug }}>{service.name}</Link></h3>
      <p>{service.description}</p>
      <Link className="offering-detail-link" to="/offerings/$slug" params={{ slug: service.slug }}>View details <ArrowUpRight size={16} /></Link>
      <OfferingEnquiry service={service} />
    </div>
  </article>;
}
