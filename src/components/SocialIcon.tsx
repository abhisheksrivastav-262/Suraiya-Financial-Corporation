export function SocialIcon({ name }: { name: string }) {
  return <span aria-hidden="true" className="social-brand-icon" style={{ maskImage: `url(/brand-icons/${name}.svg)`, WebkitMaskImage: `url(/brand-icons/${name}.svg)` }} />;
}
