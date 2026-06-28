import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { galleryItems } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";
import Lightbox from "../ui/Lightbox";

export default function DigitalGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const navigate = (dir) => {
    setLightboxIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return galleryItems.length - 1;
      if (next >= galleryItems.length) return 0;
      return next;
    });
  };

  return (
    <section id="gallery" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Creative Works"
          title="Digital Gallery"
          description="A visual collection of artwork, photography, design, and memorable moments."
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryItems.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.05}>
              <button
                onClick={() => setLightboxIndex(i)}
                className="relative w-full break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                  <span className="text-white/70 text-xs">{item.category}</span>
                  <ZoomIn size={20} className="absolute top-3 right-3 text-white/80" />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {lightboxIndex !== null && (
          <Lightbox
            items={galleryItems}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={navigate}
          />
        )}
      </div>
    </section>
  );
}
