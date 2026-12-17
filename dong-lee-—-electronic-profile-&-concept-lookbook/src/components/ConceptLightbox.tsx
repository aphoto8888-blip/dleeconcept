import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, Camera, Sun, Film, Check, ChevronLeft, ChevronRight, Link2 } from 'lucide-react';
import { ConceptTreatment, UploadedGalleryItem } from '../data/profileData';
import { ConceptVisualBoard } from './ConceptVisualBoard';

interface ConceptLightboxProps {
  concept: ConceptTreatment | null;
  attachedPhotos: UploadedGalleryItem[];
  initialPhotoIndex?: number;
  onClose: () => void;
  onSelectForBooking: (conceptTitle: string) => void;
}

export const ConceptLightbox: React.FC<ConceptLightboxProps> = ({
  concept,
  attachedPhotos,
  initialPhotoIndex = 0,
  onClose,
  onSelectForBooking,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(initialPhotoIndex);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActivePhotoIndex(initialPhotoIndex);
    setCopiedLink(false);
  }, [concept?.id, initialPhotoIndex]);

  useEffect(() => {
    if (!concept) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (attachedPhotos.length > 1) {
        if (e.key === 'ArrowLeft') {
          setActivePhotoIndex((prev) => (prev - 1 + attachedPhotos.length) % attachedPhotos.length);
        } else if (e.key === 'ArrowRight') {
          setActivePhotoIndex((prev) => (prev + 1) % attachedPhotos.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [concept, attachedPhotos.length, onClose]);

  if (!concept) return null;

  const hasPhotos = attachedPhotos.length > 0;
  const activePhoto = hasPhotos ? attachedPhotos[activePhotoIndex] || attachedPhotos[0] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-concept-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-[#0F0F12] border border-white/15 rounded-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng xem chi tiết"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/75 border border-white/20 text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left media frame */}
        <div className="lg:col-span-7 relative bg-[#070709] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          {activePhoto ? (
            <div className="flex flex-col h-full">
              <div className="relative flex-1 min-h-[320px] lg:min-h-[480px] flex items-center justify-center bg-[#070709]">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title || concept.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[520px] object-contain"
                />
                {attachedPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIndex((prev) => (prev - 1 + attachedPhotos.length) % attachedPhotos.length)
                      }
                      aria-label="Ảnh trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#E5A93C] flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePhotoIndex((prev) => (prev + 1) % attachedPhotos.length)}
                      aria-label="Ảnh tiếp theo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#E5A93C] flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/55 to-transparent">
                  <div className="flex items-center justify-between gap-4 text-xs text-white/85">
                    <span className="font-medium text-[#F5F4F0] truncate">{activePhoto.title}</span>
                    <span className="font-mono tabular-nums shrink-0 text-[#E5A93C]">
                      {activePhotoIndex + 1} / {attachedPhotos.length}
                    </span>
                  </div>
                  {activePhoto.caption && (
                    <p className="text-xs text-white/75 mt-1 line-clamp-2">{activePhoto.caption}</p>
                  )}
                </div>
              </div>

              {attachedPhotos.length > 1 && (
                <div className="p-3 border-t border-white/10 bg-[#0B0B0E] flex items-center gap-2 overflow-x-auto">
                  {attachedPhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`Xem ${photo.title}`}
                      className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border transition-colors ${
                        idx === activePhotoIndex
                          ? 'border-[#E5A93C] ring-1 ring-[#E5A93C]'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="relative w-full h-full min-h-[320px] lg:min-h-[540px]">
              <ConceptVisualBoard concept={concept} />
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                <div className="text-xs text-[#E5A93C] font-mono tracking-wider">
                  CONCEPT TREATMENT {concept.index}
                </div>
                <p className="text-sm text-white/85 mt-1">
                  Bảng định hướng ánh sáng, thông số máy quay và bảng màu chỉnh hậu kỳ để khách hàng duyệt trước khi sản xuất.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right detailed specification */}
        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                <span>Concept {concept.index}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#E5A93C]">{concept.categoryLabel}</span>
              </div>
              <h3
                id="lightbox-concept-title"
                className="font-editorial text-2xl md:text-3xl font-semibold text-[#F5F4F0] mt-2 leading-tight"
              >
                {concept.title}
              </h3>
              <p className="text-sm text-[#D4D4D8] mt-2 leading-relaxed">{concept.description}</p>
            </div>

            {/* Mood keywords (unboxed text separators) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA] border-t border-white/10 pt-4">
              {concept.moodKeywords.map((kw, idx) => (
                <React.Fragment key={kw}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{kw}</span>
                </React.Fragment>
              ))}
            </div>

            {/* Camera & Lighting Specs */}
            <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Camera className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#A1A1AA]">Thiết bị & Ống kính: </span>
                  <span className="text-[#F5F4F0] font-mono tabular-nums">
                    {concept.cameraSpec.camera} · {concept.cameraSpec.lens}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Sun className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#A1A1AA]">Ánh sáng & Nhiệt màu: </span>
                  <span className="text-[#F5F4F0]">
                    {concept.cameraSpec.lighting} ({concept.cameraSpec.colorTemp})
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Film className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#A1A1AA]">Khung hình: </span>
                  <span className="text-[#F5F4F0] font-mono tabular-nums">{concept.cameraSpec.aspect}</span>
                </div>
              </div>
            </div>

            {/* Color Palette */}
            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-[#A1A1AA] mb-2.5">Bảng màu & Grading (LUT Reference)</div>
              <div className="grid grid-cols-4 gap-2">
                {concept.colorPalette.map((sw) => (
                  <div key={sw.hex} className="space-y-1">
                    <div
                      className="h-7 rounded border border-white/15"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <div className="text-[11px] text-[#D4D4D8] truncate">{sw.name}</div>
                    <div className="text-[10px] font-mono text-[#A1A1AA] tabular-nums">{sw.hex}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-[#A1A1AA] mb-2">Sản phẩm bàn giao dự kiến</div>
              <ul className="space-y-1.5">
                {concept.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#E4E4E7]">
                    <Check className="w-3.5 h-3.5 text-[#E5A93C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectForBooking(concept.title)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E5A93C] text-[#070709] text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
            >
              <span>Chọn Concept này để tư vấn</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                const shortUrl = `${window.location.origin}/?c=${concept.index}`;
                navigator.clipboard
                  ?.writeText(shortUrl)
                  .then(() => {
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2500);
                  })
                  .catch(() => {});
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 text-xs sm:text-sm font-medium text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Link2 className="w-4 h-4" />}
              <span>{copiedLink ? 'Đã chép link' : 'Chép link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
