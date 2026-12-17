import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  FolderPlus,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BUILT_IN_CONCEPT_PHOTOS,
  CONCEPT_CATEGORIES,
  CONCEPT_TREATMENTS,
  CORE_RESPONSIBILITIES,
  CORE_SKILLS,
  ConceptCategory,
  ConceptTreatment,
  EQUIPMENT_AND_PROCESS,
  EXPERIENCE_LIST,
  HERO_METRICS,
  HIGHLIGHT_STRENGTHS,
  PARTNERS_LIST,
  PROFILE_INFO,
  SOFTWARE_STACK,
  UploadedGalleryItem,
} from './data/profileData';
import {
  loadCustomConcepts,
  loadCustomGallery,
  saveCustomConcepts,
  saveCustomGallery,
} from './utils/galleryStorage';
import { ConceptVisualBoard } from './components/ConceptVisualBoard';
import { ConceptLightbox } from './components/ConceptLightbox';
import { ConceptStudioManager } from './components/ConceptStudioManager';

const CUSTOM_CONCEPT_OPTION = '__custom__';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ConceptCategory>('all');
  const [selectedConcept, setSelectedConcept] = useState<ConceptTreatment | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0);
  const [customConcepts, setCustomConcepts] = useState<ConceptTreatment[]>(() => loadCustomConcepts());
  const [customPhotos, setCustomPhotos] = useState<UploadedGalleryItem[]>(() => loadCustomGallery());
  const [showStudioManager, setShowStudioManager] = useState(false);
  const [activeStandalonePhoto, setActiveStandalonePhoto] = useState<UploadedGalleryItem | null>(null);
  const [portraitLoadFailed, setPortraitLoadFailed] = useState(false);
  const [failedPartnerIds, setFailedPartnerIds] = useState<Record<string, boolean>>({});

  // Booking / Consultation form state
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [bookingConcept, setBookingConcept] = useState(CONCEPT_TREATMENTS[0].title);
  const [customConceptInput, setCustomConceptInput] = useState('');
  const [bookingFormat, setBookingFormat] = useState('Chụp ảnh & Quay video trọn gói');
  const [bookingTimeline, setBookingTimeline] = useState('Trong tháng này');
  const [bookingLocation, setBookingLocation] = useState('Đà Nẵng');
  const [bookingBudget, setBookingBudget] = useState('Linh hoạt theo tư vấn');
  const [bookingNotes, setBookingNotes] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    saveCustomGallery(customPhotos);
  }, [customPhotos]);

  useEffect(() => {
    saveCustomConcepts(customConcepts);
  }, [customConcepts]);

  useEffect(() => {
    if (!activeStandalonePhoto) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStandalonePhoto(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeStandalonePhoto]);

  const allConcepts = useMemo(() => {
    return [...customConcepts, ...CONCEPT_TREATMENTS];
  }, [customConcepts]);

  const filteredConcepts = useMemo(() => {
    if (activeCategory === 'all') return allConcepts;
    return allConcepts.filter((c) => c.category === activeCategory);
  }, [allConcepts, activeCategory]);

  const standalonePhotos = useMemo(() => {
    const filtered = customPhotos.filter((p) => !p.conceptId);
    if (activeCategory === 'all') return filtered;
    return filtered.filter((p) => p.category === activeCategory);
  }, [customPhotos, activeCategory]);

  const photosByConcept = useMemo(() => {
    const map: Record<string, UploadedGalleryItem[]> = {};
    for (const item of [...customPhotos, ...BUILT_IN_CONCEPT_PHOTOS]) {
      if (item.conceptId) {
        if (!map[item.conceptId]) map[item.conceptId] = [];
        map[item.conceptId].push(item);
      }
    }
    return map;
  }, [customPhotos]);

  const openConceptModal = (concept: ConceptTreatment, photoIndex = 0) => {
    setSelectedPhotoIndex(photoIndex);
    setSelectedConcept(concept);
    try {
      window.history.replaceState(null, '', `/?c=${concept.index}`);
    } catch {
      // ignore history errors in restricted contexts
    }
  };

  const closeConceptModal = () => {
    setSelectedConcept(null);
    try {
      window.history.replaceState(null, '', window.location.pathname || '/');
    } catch {
      // ignore history errors
    }
  };

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawParam = params.get('c')?.trim() || window.location.hash.replace(/^#/, '').trim();
      if (!rawParam) return;
      const paddedIndex = /^\d+$/.test(rawParam) ? rawParam.padStart(2, '0') : rawParam;
      const matched = allConcepts.find(
        (c) => c.index === paddedIndex || c.id.toLowerCase() === rawParam.toLowerCase()
      );
      if (matched) {
        setSelectedPhotoIndex(0);
        setSelectedConcept(matched);
      }
    } catch {
      // ignore URL parsing errors
    }
  }, [allConcepts]);

  const handleAddGalleryItems = (newItems: UploadedGalleryItem[]) => {
    setCustomPhotos((prev) => [...newItems, ...prev]);
  };

  const handleRemoveGalleryItem = (id: string) => {
    setCustomPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCreateCustomConcept = (concept: ConceptTreatment, photos: UploadedGalleryItem[]) => {
    setCustomConcepts((prev) => [concept, ...prev]);
    if (photos.length > 0) {
      setCustomPhotos((prev) => [...photos, ...prev]);
    }
  };

  const handleDeleteCustomConcept = (conceptId: string) => {
    setCustomConcepts((prev) => prev.filter((c) => c.id !== conceptId));
    setCustomPhotos((prev) => prev.filter((p) => p.conceptId !== conceptId));
  };

  const handleClearStudioData = () => {
    setCustomConcepts([]);
    setCustomPhotos([]);
  };

  const handleSelectConceptForBooking = (conceptTitle: string) => {
    setBookingConcept(conceptTitle);
    closeConceptModal();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const effectiveBookingConcept =
    bookingConcept === CUSTOM_CONCEPT_OPTION
      ? customConceptInput.trim() || 'Concept tự nhập theo ý tưởng riêng'
      : bookingConcept;

  const matchedConceptSpec = useMemo(() => {
    const matched = allConcepts.find((c) => c.title === effectiveBookingConcept);
    return matched?.cameraSpec ?? null;
  }, [allConcepts, effectiveBookingConcept]);

  const formattedBriefText = useMemo(() => {
    const lines = [
      `PHIẾU THAM KHẢO CONCEPT — ${PROFILE_INFO.studioName}`,
      `Khách hàng: ${clientName.trim() || '(Chưa nhập tên)'}`,
      `Liên hệ: ${clientContact.trim() || '(Chưa nhập SĐT/Zalo/Email)'}`,
      `Concept quan tâm: ${effectiveBookingConcept}`,
      `Hạng mục: ${bookingFormat}`,
      `Thời gian dự kiến: ${bookingTimeline.trim() || 'Linh hoạt'}`,
      `Địa điểm thực hiện: ${bookingLocation.trim() || 'Đà Nẵng'}`,
      `Ngân sách dự kiến: ${bookingBudget}`,
      `Ghi chú thêm: ${bookingNotes.trim() || 'Cần tư vấn chi tiết về bối cảnh, chi phí và lịch quay chụp.'}`,
    ];

    if (matchedConceptSpec) {
      lines.push(
        `--- Thông số tham khảo Concept ---`,
        `Thiết bị: ${matchedConceptSpec.camera} · ${matchedConceptSpec.lens}`,
        `Ánh sáng: ${matchedConceptSpec.lighting}`,
        `Màu & Khung hình: ${matchedConceptSpec.colorTemp} · ${matchedConceptSpec.aspect}`
      );
    }

    return lines.join('\n');
  }, [
    clientName,
    clientContact,
    effectiveBookingConcept,
    bookingFormat,
    bookingTimeline,
    bookingLocation,
    bookingBudget,
    bookingNotes,
    matchedConceptSpec,
  ]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBriefText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F4F0]">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#070709]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-editorial text-xl md:text-2xl font-semibold tracking-tight text-[#F5F4F0] whitespace-nowrap shrink-0"
          >
            {PROFILE_INFO.fullName}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[#A1A1AA]">
            <a
              href="#about"
              className="hover:text-[#F5F4F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Giới thiệu
            </a>
            <a
              href="#partners"
              className="hover:text-[#F5F4F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đối tác
            </a>
            <a
              href="#concepts"
              className="hover:text-[#F5F4F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Concept
            </a>
            <a
              href="#cv"
              className="hover:text-[#F5F4F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hồ sơ CV
            </a>
            <a
              href="#contact"
              className="hover:text-[#F5F4F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Liên hệ
            </a>
          </nav>

          <a
            href="#contact"
            className="px-4 py-2 rounded-lg bg-[#E5A93C] text-[#070709] text-xs md:text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap shrink-0"
          >
            Đặt lịch tư vấn
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section id="about" className="max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] tracking-wide">
                  <span className="text-[#E5A93C] font-medium">{PROFILE_INFO.studioName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE_INFO.location}</span>
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-tight text-[#F5F4F0]">
                  Đạo Diễn &amp; Nhiếp Ảnh Nghệ Thuật
                </h1>

                <p className="text-base sm:text-lg text-[#E5A93C] font-medium italic font-editorial tracking-wide">
                  “{PROFILE_INFO.tagline}”
                </p>

                <p className="text-sm sm:text-base text-[#D4D4D8] leading-[1.7] max-w-[62ch]">
                  {PROFILE_INFO.bio}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#concepts"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E5A93C] text-[#070709] text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Tham khảo Concept</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A1A1AA] pt-2 border-t border-white/10">
                  <span>{PROFILE_INFO.roleSecondary}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{PROFILE_INFO.phoneDisplay}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE_INFO.email}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Extracted Authentic Portrait from CV */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] lg:min-h-[500px] rounded-2xl overflow-hidden border border-white/10 bg-[#101014] flex items-end justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 62% 30%, rgba(229, 169, 60, 0.22) 0%, rgba(45, 42, 38, 0.25) 45%, rgba(7, 7, 9, 0.92) 85%)',
                  }}
                />

                {!portraitLoadFailed ? (
                  <img
                    src={PROFILE_INFO.portraitSrc}
                    alt={`${PROFILE_INFO.fullName} — ${PROFILE_INFO.rolePrimary}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitLoadFailed(true)}
                    className="relative z-10 w-full h-full max-h-[540px] object-contain object-bottom pt-6 px-4"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center">
                    <Camera className="w-10 h-10 text-[#E5A93C] mb-3" />
                    <div className="font-editorial text-2xl text-[#F5F4F0]">{PROFILE_INFO.fullName}</div>
                    <div className="text-xs text-[#A1A1AA] mt-1">{PROFILE_INFO.rolePrimary}</div>
                  </div>
                )}

                <div className="absolute bottom-0 inset-x-0 z-20 p-5 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-transparent">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-medium text-[#F5F4F0]">{PROFILE_INFO.fullName}</div>
                      <div className="text-[#A1A1AA] mt-0.5">{PROFILE_INFO.location}</div>
                    </div>
                    <div className="text-right font-mono text-[11px] text-[#E5A93C] tabular-nums">
                      Sony Alpha 7 &amp; Cinema Rig
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Metric Strip Below Hero Split */}
          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-editorial text-3xl font-semibold text-[#F5F4F0] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#E5A93C]">{metric.label}</div>
                <div className="text-xs text-[#A1A1AA]">{metric.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div className="border-y border-white/10 bg-[#0B0B0E] py-3 overflow-hidden select-none">
          <div className="animate-marquee text-xs tracking-[0.22em] text-[#A1A1AA] uppercase">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Đạo diễn hình ảnh</span>
                <span aria-hidden="true" className="text-[#E5A93C]">·</span>
                <span>Nhiếp ảnh nghệ thuật</span>
                <span aria-hidden="true" className="text-[#E5A93C]">·</span>
                <span>Xây dựng concept độc bản</span>
                <span aria-hidden="true" className="text-[#E5A93C]">·</span>
                <span>Quay dựng TVC &amp; Phim thương hiệu</span>
                <span aria-hidden="true" className="text-[#E5A93C]">·</span>
                <span>Đào tạo truyền thông đa phương tiện</span>
                <span aria-hidden="true" className="text-[#E5A93C]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted Partners Section */}
        <section id="partners" className="border-b border-white/10 bg-[#09090C]">
          <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs text-[#E5A93C] tracking-wider font-medium">
                  Đơn vị đồng hành &amp; tin tưởng
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F4F0]">
                  Đối Tác Của Chúng Tôi
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
                Kinh nghiệm hợp tác sản xuất hình ảnh, phim truyền thông và sự kiện cùng các thương hiệu hàng đầu tại
                Đà Nẵng &amp; khu vực Miền Trung.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PARTNERS_LIST.map((partner) => {
                const logoFailed = failedPartnerIds[partner.id];
                return (
                  <article
                    key={partner.id}
                    className="rounded-2xl border border-white/10 bg-[#0F0F12] overflow-hidden flex flex-col justify-between hover:border-[#E5A93C]/50 transition-colors"
                  >
                    <div
                      className="h-36 px-6 py-5 flex items-center justify-center overflow-hidden border-b border-black/10"
                      style={{ backgroundColor: partner.surfaceBg }}
                    >
                      {!logoFailed ? (
                        <img
                          src={partner.logoSrc}
                          alt={`Logo ${partner.name}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPartnerIds((prev) => ({ ...prev, [partner.id]: true }))
                          }
                          className={
                            partner.fitMode === 'cover'
                              ? 'h-full w-auto max-h-32 object-contain'
                              : 'max-h-20 max-w-full w-auto object-contain'
                          }
                        />
                      ) : (
                        <div className="font-editorial text-lg font-semibold text-[#111115] text-center">
                          {partner.name}
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono text-[#E5A93C]">{partner.sector}</div>
                        <h3 className="text-sm font-semibold text-[#F5F4F0] leading-snug">
                          {partner.name}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed">
                          {partner.collaboration}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Concept Reference Library (100% Standalone on Web) */}
        <section id="concepts" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs text-[#E5A93C] tracking-wider font-medium">
                Thư viện tham khảo concept trực tiếp
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
                Bộ Concept Sản Xuất &amp; Bảng Màu Điện Ảnh
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Khách hàng chọn từng concept bên dưới để xem trực tiếp hình ảnh, bố cục ánh sáng, ống kính, bảng màu
                LUT và danh sách bàn giao ngay trên trang.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowStudioManager((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showStudioManager
                    ? 'bg-[#E5A93C] text-[#070709] border-[#E5A93C]'
                    : 'border-white/15 text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C]'
                }`}
              >
                <FolderPlus className="w-4 h-4" />
                <span>{showStudioManager ? 'Đóng trình tạo Concept' : 'Tạo Concept & Tải ảnh lên'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Lọc theo nhóm concept"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#111115] border border-white/10 w-fit mb-8"
          >
            {CONCEPT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#E5A93C] text-[#070709]'
                      : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Expandable Studio Concept & Photo Manager */}
          {showStudioManager && (
            <ConceptStudioManager
              allConcepts={allConcepts}
              customConcepts={customConcepts}
              items={customPhotos}
              onAddItems={handleAddGalleryItems}
              onRemoveItem={handleRemoveGalleryItem}
              onCreateConcept={handleCreateCustomConcept}
              onDeleteCustomConcept={handleDeleteCustomConcept}
              onClearAll={handleClearStudioData}
            />
          )}

          {/* Dynamic Bento Grid of Standalone Concept Treatments */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredConcepts.map((concept) => {
              const attached = photosByConcept[concept.id] || [];
              const primaryPhoto = attached[0];
              const isMultiPhotoShowcase = attached.length >= 2;

              if (isMultiPhotoShowcase) {
                return (
                  <article
                    key={concept.id}
                    className="md:col-span-2 lg:col-span-3 rounded-2xl overflow-hidden border border-white/15 bg-[#0F0F12] p-6 md:p-8 space-y-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
                      <div className="space-y-2 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                          <span className="font-mono text-[#E5A93C] tabular-nums">Concept {concept.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{concept.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-[#F5F4F0]">{attached.length} khung hình</span>
                        </div>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F4F0]">
                          {concept.title}
                        </h3>
                        <p className="text-xs text-[#E5A93C]">{concept.subtitle}</p>
                        <p className="text-sm text-[#D4D4D8] leading-relaxed pt-1">{concept.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <div className="flex items-center gap-1.5 mr-2">
                          {concept.colorPalette.map((sw) => (
                            <span
                              key={sw.hex}
                              title={`${sw.name} (${sw.hex})`}
                              className="w-4 h-4 rounded-xs border border-white/20"
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => openConceptModal(concept, 0)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-xs sm:text-sm font-medium text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
                        >
                          <span>Thông số &amp; Bàn giao</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectConceptForBooking(concept.title)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E5A93C] text-[#070709] text-xs sm:text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
                        >
                          <span>Chọn Concept này</span>
                        </button>
                      </div>
                    </div>

                    {/* Multi-photo editorial grid (balanced for mixed landscape+portrait, 1L+7P, 7-photo, and generic spreads) */}
                    {(() => {
                      const indexedPhotos = attached.map((photo, photoIdx) => ({ photo, photoIdx }));
                      const landscapeItems = indexedPhotos.filter(
                        ({ photo }) => photo.orientation === 'landscape'
                      );
                      const portraitItems = indexedPhotos.filter(
                        ({ photo }) => photo.orientation !== 'landscape'
                      );

                      if (landscapeItems.length >= 2 && portraitItems.length >= 2) {
                        return (
                          <div className="space-y-3.5">
                            <div
                              className={`grid gap-3.5 ${
                                landscapeItems.length === 3
                                  ? 'grid-cols-1 sm:grid-cols-3'
                                  : 'grid-cols-1 md:grid-cols-2'
                              }`}
                            >
                              {landscapeItems.map(({ photo, photoIdx }, lIdx) => (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => openConceptModal(concept, photoIdx)}
                                  className="group relative aspect-[3/2] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                                >
                                  <img
                                    src={photo.imageUrl}
                                    alt={photo.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                  <div className="absolute bottom-3.5 left-4 right-4">
                                    <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                      {String(photoIdx + 1).padStart(2, '0')}
                                      {lIdx === 0 ? ' · FEATURE SPREAD' : ''}
                                    </div>
                                    <div className="text-sm sm:text-base font-medium text-[#F5F4F0] truncate mt-0.5">
                                      {photo.title}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>

                            <div
                              className={`grid gap-3.5 ${
                                portraitItems.length === 3
                                  ? 'grid-cols-1 sm:grid-cols-3'
                                  : portraitItems.length === 2
                                    ? 'grid-cols-1 sm:grid-cols-2'
                                    : 'grid-cols-2 sm:grid-cols-4'
                              }`}
                            >
                              {portraitItems.map(({ photo, photoIdx }) => (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => openConceptModal(concept, photoIdx)}
                                  className="group relative aspect-[2/3] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                                >
                                  <img
                                    src={photo.imageUrl}
                                    alt={photo.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                  <div className="absolute bottom-3 left-3.5 right-3.5">
                                    <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                      {String(photoIdx + 1).padStart(2, '0')}
                                    </div>
                                    <div className="text-xs sm:text-sm font-medium text-[#F5F4F0] truncate mt-0.5">
                                      {photo.title}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      }

                      if (attached[0]?.orientation === 'landscape' && attached.length === 8) {
                        return (
                          <div className="space-y-3.5">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                              <button
                                type="button"
                                onClick={() => openConceptModal(concept, 0)}
                                className="lg:col-span-8 group relative aspect-[3/2] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                              >
                                <img
                                  src={attached[0].imageUrl}
                                  alt={attached[0].title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-4 left-4 right-4">
                                  <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                    01 · CENTERPIECE
                                  </div>
                                  <div className="text-sm sm:text-base font-medium text-[#F5F4F0] truncate mt-0.5">
                                    {attached[0].title}
                                  </div>
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => openConceptModal(concept, 1)}
                                className="lg:col-span-4 group relative aspect-[3/4] lg:aspect-auto rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                              >
                                <img
                                  src={attached[1].imageUrl}
                                  alt={attached[1].title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-4 left-4 right-4">
                                  <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">02</div>
                                  <div className="text-sm font-medium text-[#F5F4F0] truncate mt-0.5">
                                    {attached[1].title}
                                  </div>
                                </div>
                              </button>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                              {attached.slice(2).map((photo, offsetIdx) => {
                                const photoIdx = offsetIdx + 2;
                                return (
                                  <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => openConceptModal(concept, photoIdx)}
                                    className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                                  >
                                    <img
                                      src={photo.imageUrl}
                                      alt={photo.title}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-3 left-3.5 right-3.5">
                                      <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                        {String(photoIdx + 1).padStart(2, '0')}
                                      </div>
                                      <div className="text-xs sm:text-sm font-medium text-[#F5F4F0] truncate mt-0.5">
                                        {photo.title}
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }

                      if (attached.length === 7) {
                        return (
                          <div className="space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                              {attached.slice(0, 3).map((photo, photoIdx) => (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => openConceptModal(concept, photoIdx)}
                                  className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                                >
                                  <img
                                    src={photo.imageUrl}
                                    alt={photo.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                  <div className="absolute bottom-3.5 left-4 right-4">
                                    <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                      {String(photoIdx + 1).padStart(2, '0')}
                                    </div>
                                    <div className="text-sm font-medium text-[#F5F4F0] truncate mt-0.5">
                                      {photo.title}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                              {attached.slice(3).map((photo, offsetIdx) => {
                                const photoIdx = offsetIdx + 3;
                                return (
                                  <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => openConceptModal(concept, photoIdx)}
                                    className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                                  >
                                    <img
                                      src={photo.imageUrl}
                                      alt={photo.title}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-3 left-3 right-3">
                                      <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                        {String(photoIdx + 1).padStart(2, '0')}
                                      </div>
                                      <div className="text-xs font-medium text-[#F5F4F0] truncate mt-0.5">
                                        {photo.title}
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          className={`grid gap-3.5 ${
                            attached.length === 3
                              ? 'grid-cols-1 sm:grid-cols-3'
                              : attached.length === 2
                                ? 'grid-cols-1 sm:grid-cols-2'
                                : 'grid-cols-2 sm:grid-cols-4'
                          }`}
                        >
                          {attached.map((photo, photoIdx) => (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() => openConceptModal(concept, photoIdx)}
                              className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#070709] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                            >
                              <img
                                src={photo.imageUrl}
                                alt={photo.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                              <div className="absolute bottom-3 left-3 right-3">
                                <div className="font-mono text-[10px] text-[#E5A93C] tabular-nums">
                                  {String(photoIdx + 1).padStart(2, '0')}
                                </div>
                                <div className="text-xs font-medium text-[#F5F4F0] truncate mt-0.5">
                                  {photo.title}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      );
                    })()}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                      <span className="font-mono tabular-nums">
                        {concept.cameraSpec.camera} · {concept.cameraSpec.lens}
                      </span>
                      <span>{concept.cameraSpec.lighting}</span>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={concept.id}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0F0F12] flex flex-col justify-between hover:border-[#E5A93C]/60 transition-colors col-span-1"
                >
                  <button
                    type="button"
                    onClick={() => openConceptModal(concept, 0)}
                    className="text-left flex flex-col h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                  >
                    {/* Visual Area */}
                    <div className="relative w-full h-56 overflow-hidden bg-[#070709]">
                      {primaryPhoto ? (
                        <img
                          src={primaryPhoto.imageUrl}
                          alt={primaryPhoto.title || concept.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <ConceptVisualBoard concept={concept} />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-[#0F0F12]/25 to-transparent pointer-events-none" />

                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                        <div className="text-xs text-[#D4D4D8]">
                          <span className="font-mono text-[#E5A93C] tabular-nums">Concept {concept.index}</span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>{concept.categoryLabel}</span>
                          {attached.length > 0 && (
                            <>
                              <span aria-hidden="true" className="mx-2">·</span>
                              <span className="font-mono tabular-nums text-white">{attached.length} ảnh</span>
                            </>
                          )}
                        </div>
                        <span className="w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white group-hover:border-[#E5A93C] group-hover:text-[#E5A93C] flex items-center justify-center shrink-0 transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Text Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#F5F4F0] group-hover:text-[#E5A93C] transition-colors">
                          {concept.title}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] mt-1">{concept.subtitle}</p>
                        <p className="text-sm text-[#D4D4D8] mt-3 leading-relaxed line-clamp-3">
                          {concept.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                        <span className="font-mono truncate tabular-nums">{concept.cameraSpec.lens}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {concept.colorPalette.map((sw) => (
                            <span
                              key={sw.hex}
                              className="w-3 h-3 rounded-xs border border-white/20"
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Standalone Uploaded Photos Grid */}
          {standalonePhotos.length > 0 && (
            <div className="mt-14 pt-12 border-t border-white/10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#F5F4F0]">
                    Bộ Sưu Tập Ảnh Thực Tế
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    Nhấp vào từng ảnh để xem kích thước lớn và thông số chụp.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#E5A93C] tabular-nums">
                  {standalonePhotos.length} tác phẩm
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {standalonePhotos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveStandalonePhoto(photo)}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0F0F12] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-sm font-semibold text-[#F5F4F0] truncate">{photo.title}</div>
                      {photo.cameraExif && (
                        <div className="text-xs font-mono text-[#E5A93C] mt-0.5 truncate tabular-nums">
                          {photo.cameraExif}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* CV Profile, Capabilities & Production Workflow */}
        <section id="cv" className="border-t border-white/10 bg-[#0B0B0E]">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 space-y-16">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs text-[#E5A93C] tracking-wider font-medium">
                Hồ sơ năng lực &amp; kinh nghiệm thực chiến
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
                Năng Lực Sản Xuất &amp; Quy Trình Chuyên Nghiệp
              </h2>
            </div>

            {/* Experience & Responsibilities Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#F5F4F0]">Kinh nghiệm điều hành &amp; sản xuất</h3>
                <div className="space-y-6">
                  {EXPERIENCE_LIST.map((exp) => (
                    <div key={exp.organization} className="pb-6 border-b border-white/10 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="font-mono text-[#E5A93C] tabular-nums">{exp.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.organization}</span>
                      </div>
                      <div className="text-base font-semibold text-[#F5F4F0] mt-1.5">{exp.role}</div>
                      <p className="text-sm text-[#D4D4D8] mt-2 leading-relaxed">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#F5F4F0]">Vai trò đảm nhiệm trực tiếp</h3>
                <ul className="space-y-3.5">
                  {CORE_RESPONSIBILITIES.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 p-4 rounded-xl bg-[#111115] border border-white/10"
                    >
                      <span className="font-mono text-xs text-[#E5A93C] tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[#E4E4E7] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4 Core Skills */}
            <div className="space-y-6 pb-12 border-b border-white/10">
              <h3 className="text-lg font-semibold text-[#F5F4F0]">Kỹ năng chuyên môn</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CORE_SKILLS.map((skill) => (
                  <div
                    key={skill.index}
                    className="p-6 rounded-2xl bg-[#111115] border border-white/10 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="font-mono text-xs text-[#E5A93C] tabular-nums">{skill.index}.</div>
                      <h4 className="text-base font-semibold text-[#F5F4F0]">{skill.title}</h4>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Software + Equipment & Strengths */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#F5F4F0]">Phần mềm sử dụng thành thạo</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SOFTWARE_STACK.map((sw) => (
                      <div
                        key={sw.code}
                        className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111115] border border-white/10"
                      >
                        <div
                          className="w-10 h-10 rounded-lg border border-white/15 bg-[#070709] flex items-center justify-center font-mono text-sm font-semibold shrink-0"
                          style={{ color: sw.accent }}
                        >
                          {sw.code}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#F5F4F0] truncate">{sw.name}</div>
                          <div className="text-xs text-[#A1A1AA] truncate">{sw.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-[#F5F4F0]">Thiết bị &amp; Quy trình</h3>
                  <ul className="space-y-2.5">
                    {EQUIPMENT_AND_PROCESS.map((eq) => (
                      <li key={eq} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                        <Check className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-8">
                <div className="p-6 rounded-2xl bg-[#111115] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#E5A93C] font-medium">
                    <Sparkles className="w-4 h-4" />
                    <span>Định hướng nghề nghiệp</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#F5F4F0] leading-relaxed">
                    {PROFILE_INFO.careerGoal}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-[#F5F4F0]">Ưu điểm nổi bật</h3>
                  <ul className="space-y-2.5">
                    {HIGHLIGHT_STRENGTHS.map((st) => (
                      <li key={st} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                        <Check className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Consultation & Contact */}
        <section id="contact" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="text-xs text-[#E5A93C] tracking-wider font-medium">
                  Kết nối &amp; tư vấn sản xuất
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
                  Trao Đổi Concept Cho Dự Án Của Bạn
                </h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Gửi nhanh nhu cầu quay chụp, sự kiện hoặc chương trình đào tạo. Ekip sẽ phản hồi kèm đề xuất
                  treatment và báo giá chi tiết.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
                <a
                  href={`tel:${PROFILE_INFO.phone}`}
                  className="flex items-center gap-3 text-[#F5F4F0] hover:text-[#E5A93C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E5A93C] shrink-0" />
                  <span className="font-mono tabular-nums">{PROFILE_INFO.phoneDisplay}</span>
                  <span className="text-xs text-[#A1A1AA]">(Hotline)</span>
                </a>

                <a
                  href={`https://zalo.me/${PROFILE_INFO.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F5F4F0] hover:text-[#E5A93C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5A93C] shrink-0" />
                  <span className="font-mono tabular-nums">zalo.me/{PROFILE_INFO.phone}</span>
                </a>

                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="flex items-center gap-3 text-[#F5F4F0] hover:text-[#E5A93C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E5A93C] shrink-0" />
                  <span>{PROFILE_INFO.email}</span>
                </a>

                <div className="flex items-center gap-3 text-[#D4D4D8]">
                  <MapPin className="w-4 h-4 text-[#E5A93C] shrink-0" />
                  <span>{PROFILE_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-[#111115] border border-white/10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#F5F4F0]">Phiếu chọn Concept nhanh</h3>
                <span className="text-xs text-[#E5A93C] font-mono tabular-nums">
                  Zalo · {PROFILE_INFO.phoneDisplay}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Họ tên / Thương hiệu của bạn</span>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="VD: Minh Anh / Studio ABC"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Số điện thoại / Zalo liên hệ</span>
                  <input
                    type="text"
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="VD: 09xx xxx xxx"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>

                <div className="space-y-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#A1A1AA]">Concept tham khảo</span>
                    <select
                      value={bookingConcept}
                      onChange={(e) => setBookingConcept(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
                    >
                      {allConcepts.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.index}. {c.title}
                        </option>
                      ))}
                      <option value={CUSTOM_CONCEPT_OPTION}>Tự nhập Concept theo ý bạn...</option>
                      <option value="Thiết kế Concept riêng theo yêu cầu">Thiết kế Concept riêng theo yêu cầu</option>
                    </select>
                  </label>

                  {bookingConcept === CUSTOM_CONCEPT_OPTION && (
                    <input
                      type="text"
                      value={customConceptInput}
                      onChange={(e) => setCustomConceptInput(e.target.value)}
                      placeholder="Nhập tên hoặc ý tưởng Concept riêng của bạn..."
                      aria-label="Nhập tên hoặc ý tưởng Concept tự nhập"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-[#E5A93C]/60 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                    />
                  )}
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Hạng mục sản xuất</span>
                  <select
                    value={bookingFormat}
                    onChange={(e) => setBookingFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
                  >
                    <option value="Chụp ảnh & Quay video trọn gói">Chụp ảnh &amp; Quay video trọn gói</option>
                    <option value="Chụp ảnh nghệ thuật / Lookbook">Chụp ảnh nghệ thuật / Lookbook</option>
                    <option value="Quay phim thương hiệu / TVC / Recap">Quay phim thương hiệu / TVC / Recap</option>
                    <option value="Đào tạo & Workshop truyền thông">Đào tạo &amp; Workshop truyền thông</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Thời gian dự kiến</span>
                  <input
                    type="text"
                    value={bookingTimeline}
                    onChange={(e) => setBookingTimeline(e.target.value)}
                    placeholder="VD: Cuối tuần này / Tháng sau"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Địa điểm thực hiện</span>
                  <input
                    type="text"
                    value={bookingLocation}
                    onChange={(e) => setBookingLocation(e.target.value)}
                    placeholder="VD: Đà Nẵng, Hội An, Studio..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Ngân sách dự kiến</span>
                  <select
                    value={bookingBudget}
                    onChange={(e) => setBookingBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
                  >
                    <option value="Linh hoạt theo tư vấn">Linh hoạt theo tư vấn</option>
                    <option value="Dưới 5 triệu">Dưới 5 triệu</option>
                    <option value="5 – 15 triệu">5 – 15 triệu</option>
                    <option value="15 – 30 triệu">15 – 30 triệu</option>
                    <option value="Trên 30 triệu">Trên 30 triệu</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#A1A1AA]">Ghi chú bối cảnh / Yêu cầu riêng</span>
                  <input
                    type="text"
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    placeholder="VD: Số lượng nhân sự, trang phục, tông ấm..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>
              </div>

              {matchedConceptSpec && (
                <div className="p-3.5 rounded-xl bg-[#070709] border border-white/10 text-xs text-[#A1A1AA] flex flex-wrap items-center justify-between gap-2">
                  <span>Thông số đính kèm theo Concept:</span>
                  <span className="font-mono text-[#E5A93C]">
                    {matchedConceptSpec.camera} · {matchedConceptSpec.lens} · {matchedConceptSpec.aspect}
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`https://zalo.me/${PROFILE_INFO.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    navigator.clipboard
                      ?.writeText(formattedBriefText)
                      .then(() => {
                        setCopiedBrief(true);
                        setTimeout(() => setCopiedBrief(false), 3000);
                      })
                      .catch(() => {});
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E5A93C] text-[#070709] text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo · {PROFILE_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-white/15 text-sm font-medium text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
                >
                  {copiedBrief ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedBrief ? 'Đã sao chép phiếu Brief' : 'Sao chép phiếu Brief'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#070709]">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <div className="space-y-1">
            <div className="text-[#F5F4F0] font-medium">
              {PROFILE_INFO.fullName} · {PROFILE_INFO.studioName}
            </div>
            <div>{PROFILE_INFO.closingQuote}</div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`https://zalo.me/${PROFILE_INFO.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono tabular-nums hover:text-[#E5A93C] transition-colors whitespace-nowrap"
            >
              zalo.me/{PROFILE_INFO.phone}
            </a>
            <a href={`mailto:${PROFILE_INFO.email}`} className="hover:text-[#F5F4F0] transition-colors whitespace-nowrap">
              {PROFILE_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Concept Lightbox Modal */}
      <ConceptLightbox
        concept={selectedConcept}
        attachedPhotos={selectedConcept ? photosByConcept[selectedConcept.id] || [] : []}
        initialPhotoIndex={selectedPhotoIndex}
        onClose={closeConceptModal}
        onSelectForBooking={handleSelectConceptForBooking}
      />

      {/* Standalone Photo Lightbox */}
      {activeStandalonePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveStandalonePhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0F0F12] border border-white/15 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStandalonePhoto(null)}
              aria-label="Đóng ảnh"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/75 border border-white/20 text-white hover:border-[#E5A93C] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#070709] flex items-center justify-center max-h-[75vh]">
              <img
                src={activeStandalonePhoto.imageUrl}
                alt={activeStandalonePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h4 className="text-base font-semibold text-[#F5F4F0]">{activeStandalonePhoto.title}</h4>
                <p className="text-xs text-[#A1A1AA] mt-0.5">{activeStandalonePhoto.caption}</p>
              </div>
              {activeStandalonePhoto.cameraExif && (
                <div className="text-xs font-mono text-[#E5A93C] tabular-nums">
                  {activeStandalonePhoto.cameraExif}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
