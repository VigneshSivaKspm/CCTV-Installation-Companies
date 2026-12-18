import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  return (
    <section id="gallery" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Professional CCTV Installation Gallery"
            title="Explore Security Technology from Every Angle."
            description="Fourteen illustrative hardware close-ups, architectural environments and system demonstration spaces. Select any image to inspect full details."
          />
          <span className="font-mono-tech text-xs uppercase tracking-wider px-3 py-1.5 rounded bg-[#E8EBF9] text-[#373B82] self-start md:self-auto shrink-0">
            Illustrative Imagery
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left bg-white border border-[#D9E1EC] hover:border-[#373B82]/60 rounded-xl overflow-hidden flex flex-col transition-all cursor-pointer focus-visible:outline-[#373B82]"
              data-aos="zoom-in"
              data-aos-delay={(idx % 4) * 50}
            >
              <div className="relative aspect-[4/3] w-full bg-[#1C2433] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover leo-img-zoom"
                />
                <span className="absolute top-2.5 right-2.5 p-2 rounded-md bg-[#111622]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="absolute bottom-2.5 left-2.5 font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#111622]/85 text-[#37C9DD]">
                  {item.category}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-heading font-bold text-lg text-[#202837]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#677486] leading-relaxed">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </section>
  );
}
