import { SocialIcon } from "./SocialIcon";

export function WhatsAppIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return <span className={`whatsapp-mark ${className}`} style={{ width: size, height: size, display: "inline-flex", flexShrink: 0 }}><SocialIcon name="whatsapp" /></span>;
}
