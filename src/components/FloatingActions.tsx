import { Phone } from "lucide-react";
import { business, callUrl, whatsappUrl } from "@/data/business";
import { socials } from "@/data/socials";
import { SocialIcon } from "./SocialIcon";

export function FloatingActions() {
  return <div className="floating-actions social-floating" aria-label="Contact and social links">
    <a className="social-float whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${business.name}`}><SocialIcon name="whatsapp" /></a>
    {socials.map(s => <a className={`social-float ${s.icon}`} key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><SocialIcon name={s.icon} /></a>)}
    <a className="social-float call" href={callUrl} aria-label={`Call ${business.name}`}><Phone /></a>
  </div>;
}
