import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ImageLightbox } from "@/components/ImageLightbox";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Images } from "lucide-react";
import { serviceOfferings } from "@/data/offerings";
import { suppliedGalleryImages } from "@/data/galleryImages";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery | Suraiya Financial Corporation – Financial Services & Plans" },
      {
        name: "description",
        content:
          "Browse service posters, career information and recognition photos.",
      },
      { property: "og:title", content: "Gallery | Suraiya Financial Corporation" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
});

const galleryImages = [
  ...serviceOfferings.map(({ slug, name }) => ({ src: `/offering-images/${slug}.webp`, label: name })),
  ...suppliedGalleryImages,
  { src: "/gallery/6.webp", label: "Kalyan Achievers Recognition" },
  { src: "/gallery/7.webp", label: "Certificate Presentation" },
  { src: "/gallery/8.webp", label: "Team Gathering" },
  { src: "/gallery/9.webp", label: "Leadership Recognition" },
  { src: "/gallery/10.webp", label: "Business Recognition" },
  { src: "/gallery/11.webp", label: "Mumbai Blaster Recognition" },
  { src: "/gallery/12.webp", label: "Certificate Award" },
  { src: "/gallery/13.webp", label: "Advisor Recruitment" },
];

function GalleryPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrapper">
      <Breadcrumbs
        crumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
      />

      {/* HERO */}
      <section className="page-hero section-ink" aria-labelledby="gallery-heading">
        <div className="container page-hero-inner page-hero-centered">
          <div className="page-hero-copy" style={{ textAlign: "center" }} data-reveal>
            <div className="page-hero-icon-wrap" style={{ marginBottom: "2rem" }}>
              <div className="page-hero-icon-ring">
                <Images strokeWidth={1} />
              </div>
            </div>
            <p className="section-kicker light-kicker">Our Services & Plans</p>
            <h1 id="gallery-heading">
              Gallery
            </h1>
            <p className="page-hero-sub" style={{ marginInline: "auto" }}>
              Insurance and financial services, advisor opportunities, and team achievements.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="section section-light" aria-labelledby="gallery-grid-heading">
        <div className="container">
          <div className="section-heading centered-heading" data-reveal>
            <p className="section-kicker">Browse our offerings</p>
            <h2 id="gallery-grid-heading">
              Services &amp; <em>Recognition.</em>
            </h2>
            <p>
              Tap any card to open the complete image, including all charges and plan details.
            </p>
          </div>
          <div data-reveal>
            <ImageLightbox images={galleryImages} />
          </div>
        </div>
      </section>
    </div>
  );
}
