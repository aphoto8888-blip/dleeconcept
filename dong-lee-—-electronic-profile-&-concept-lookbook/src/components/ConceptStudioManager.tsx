import React, { useRef, useState } from 'react';
import { Upload, Trash2, Plus, Download, RotateCcw, Image as ImageIcon, Layers } from 'lucide-react';
import {
  CONCEPT_CATEGORIES,
  ConceptCategory,
  ConceptTreatment,
  UploadedGalleryItem,
} from '../data/profileData';
import { compressImageFile } from '../utils/galleryStorage';

interface ConceptStudioManagerProps {
  allConcepts: ConceptTreatment[];
  customConcepts: ConceptTreatment[];
  items: UploadedGalleryItem[];
  onAddItems: (newItems: UploadedGalleryItem[]) => void;
  onRemoveItem: (id: string) => void;
  onCreateConcept: (concept: ConceptTreatment, photos: UploadedGalleryItem[]) => void;
  onDeleteCustomConcept: (conceptId: string) => void;
  onClearAll: () => void;
}

export const ConceptStudioManager: React.FC<ConceptStudioManagerProps> = ({
  allConcepts,
  customConcepts,
  items,
  onAddItems,
  onRemoveItem,
  onCreateConcept,
  onDeleteCustomConcept,
  onClearAll,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const newConceptFilesRef = useRef<HTMLInputElement | null>(null);
  const importJsonRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<'create-concept' | 'attach-photos'>('create-concept');

  // Create new standalone concept state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<ConceptCategory, 'all'>>('portrait');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newLensSpec, setNewLensSpec] = useState('Sony Alpha 7 · 85mm f/1.4');
  const [newLightingSpec, setNewLightingSpec] = useState('Ánh sáng Studio / Tự nhiên');
  const [stagedImages, setStagedImages] = useState<string[]>([]);

  // Attach photos to existing concept state
  const [selectedCategory, setSelectedCategory] = useState<Exclude<ConceptCategory, 'all'>>('portrait');
  const [selectedConceptId, setSelectedConceptId] = useState<string>(allConcepts[0]?.id || '');
  const [titleInput, setTitleInput] = useState('');
  const [exifInput, setExifInput] = useState('Sony A7 · 85mm f/1.4');

  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleStageConceptPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsProcessing(true);
    setFeedback(null);
    try {
      const results: string[] = [];
      for (const file of Array.from(files).slice(0, 12)) {
        if (!file.type.startsWith('image/')) continue;
        const dataUrl = await compressImageFile(file);
        results.push(dataUrl);
      }
      if (results.length === 0) {
        setFeedback({ type: 'error', message: 'Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).' });
      } else {
        setStagedImages((prev) => [...prev, ...results]);
      }
    } catch {
      setFeedback({ type: 'error', message: 'Không thể đọc tệp ảnh, vui lòng thử lại.' });
    } finally {
      setIsProcessing(false);
      if (newConceptFilesRef.current) newConceptFilesRef.current.value = '';
    }
  };

  const handleSubmitNewConcept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFeedback({ type: 'error', message: 'Vui lòng nhập tên Concept.' });
      return;
    }
    if (stagedImages.length === 0) {
      setFeedback({ type: 'error', message: 'Vui lòng tải lên ít nhất 1 hình ảnh cho Concept này.' });
      return;
    }

    const catObj = CONCEPT_CATEGORIES.find((c) => c.id === newCategory);
    const conceptId = `custom-concept-${Date.now()}`;
    const nextIdx = String(allConcepts.length + 1).padStart(2, '0');

    const createdConcept: ConceptTreatment = {
      id: conceptId,
      index: nextIdx,
      title: newTitle.trim(),
      category: newCategory,
      categoryLabel: catObj?.label || 'Chân dung & Thời trang',
      subtitle: newSubtitle.trim() || 'Bộ ảnh concept thực tế · Dong Lee',
      description:
        newDescription.trim() ||
        'Bộ concept thực tế được xây dựng và trực tiếp sản xuất, chỉnh màu hậu kỳ bởi Dong Lee để khách hàng tham khảo trực quan trên web.',
      moodKeywords: ['Ảnh thực tế', catObj?.label || 'Concept', 'Đà Nẵng'],
      colorPalette: [
        { name: 'Obsidian', hex: '#0B0B0E' },
        { name: 'Charcoal', hex: '#2D2D32' },
        { name: 'Tungsten', hex: '#E5A93C' },
        { name: 'Ivory', hex: '#EDE7DE' },
      ],
      cameraSpec: {
        camera: 'Sony Alpha 7 Series',
        lens: newLensSpec.trim() || '85mm f/1.4 GM',
        lighting: newLightingSpec.trim() || 'Studio & Natural Light',
        colorTemp: 'Custom Color Grade',
        aspect: '3:4 & 4:5 Editorial',
      },
      deliverables: [
        'Trọn bộ ảnh chỉnh màu hậu kỳ độ phân giải cao',
        'Tư vấn trang phục, ánh sáng và bối cảnh theo concept này',
      ],
      shotNotes: ['Khung hình thực tế do Dong Lee trực tiếp thực hiện'],
      visualStyle: 'tungsten-portrait',
      featured: true,
    };

    const photos: UploadedGalleryItem[] = stagedImages.map((imgUrl, idx) => ({
      id: `photo-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      title: `${createdConcept.title} — Frame 0${idx + 1}`,
      category: newCategory,
      conceptId,
      imageUrl: imgUrl,
      caption: createdConcept.subtitle,
      cameraExif: newLensSpec.trim() || undefined,
      sourceNote: 'Bộ sưu tập studio',
      createdAt: new Date().toISOString().slice(0, 10),
    }));

    onCreateConcept(createdConcept, photos);
    setNewTitle('');
    setNewSubtitle('');
    setNewDescription('');
    setStagedImages([]);
    setFeedback({
      type: 'success',
      message: `Đã tạo Concept "${createdConcept.title}" kèm ${photos.length} ảnh trực tiếp trên web.`,
    });
  };

  const handleAttachFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsProcessing(true);
    setFeedback(null);

    try {
      const added: UploadedGalleryItem[] = [];
      for (const file of Array.from(files).slice(0, 12)) {
        if (!file.type.startsWith('image/')) continue;
        const dataUrl = await compressImageFile(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
        added.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: titleInput.trim() || cleanName || 'Ảnh Concept Studio',
          category: selectedCategory,
          conceptId: selectedConceptId || undefined,
          imageUrl: dataUrl,
          caption: 'Hình ảnh tham khảo concept trực tiếp trên hồ sơ điện tử.',
          cameraExif: exifInput.trim() || undefined,
          sourceNote: 'Ảnh dự án thực tế',
          createdAt: new Date().toISOString().slice(0, 10),
        });
      }

      if (added.length === 0) {
        setFeedback({ type: 'error', message: 'Không tìm thấy tệp hình ảnh hợp lệ.' });
      } else {
        onAddItems(added);
        setTitleInput('');
        setFeedback({
          type: 'success',
          message: `Đã thêm ${added.length} ảnh vào Concept và lưu tự động trên web.`,
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Có lỗi khi xử lý ảnh. Vui lòng thử lại với dung lượng ảnh nhỏ hơn.',
      });
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify({ customConcepts, items }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `le-ngoc-dong-concepts-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(href);
  };

  const handleImportJson = async (files: FileList | null) => {
    if (!files || !files[0]) return;
    try {
      const text = await files[0].text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((x) => x && typeof x.imageUrl === 'string');
        if (valid.length > 0) onAddItems(valid);
        setFeedback({ type: 'success', message: `Đã khôi phục ${valid.length} ảnh.` });
      } else if (parsed && Array.isArray(parsed.items)) {
        if (Array.isArray(parsed.customConcepts)) {
          for (const c of parsed.customConcepts as ConceptTreatment[]) {
            const cPhotos = (parsed.items as UploadedGalleryItem[]).filter((p) => p.conceptId === c.id);
            onCreateConcept(c, cPhotos);
          }
          const orphanPhotos = (parsed.items as UploadedGalleryItem[]).filter(
            (p) => !(parsed.customConcepts as ConceptTreatment[]).some((c) => c.id === p.conceptId)
          );
          if (orphanPhotos.length > 0) onAddItems(orphanPhotos);
        } else {
          onAddItems(parsed.items);
        }
        setFeedback({ type: 'success', message: 'Đã khôi phục bộ Concept và hình ảnh từ bản sao lưu.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Không thể đọc tệp JSON sao lưu.' });
    } finally {
      if (importJsonRef.current) importJsonRef.current.value = '';
    }
  };

  return (
    <div className="mt-6 mb-10 p-6 md:p-8 rounded-2xl bg-[#111115] border border-white/15 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#F5F4F0]">
            Tạo Concept Riêng &amp; Tải Bộ Ảnh Xem Trực Tiếp Trên Web
          </h3>
          <p className="text-sm text-[#A1A1AA] mt-1 max-w-2xl">
            Tải bộ ảnh của bạn từ thiết bị để tạo thành từng Concept độc lập xem trực tiếp trên web, không cần dẫn liên
            kết ra ngoài.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#070709] border border-white/10 shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode('create-concept')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              mode === 'create-concept' ? 'bg-[#E5A93C] text-[#070709]' : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tạo Concept mới</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('attach-photos')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              mode === 'attach-photos' ? 'bg-[#E5A93C] text-[#070709]' : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm ảnh vào Concept có sẵn</span>
          </button>
        </div>
      </div>

      {mode === 'create-concept' ? (
        <form onSubmit={handleSubmitNewConcept} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Tên Concept mới *</span>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="VD: Nàng Thơ Ánh Nắng Chiều"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Nhóm Concept</span>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as Exclude<ConceptCategory, 'all'>)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
              >
                {CONCEPT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Thiết bị &amp; Ống kính</span>
              <input
                type="text"
                value={newLensSpec}
                onChange={(e) => setNewLensSpec(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] font-mono focus:outline-none focus:border-[#E5A93C]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Tóm tắt phong cách / Mood</span>
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="VD: Tông màu phim ấm · Chân dung ngoại cảnh tự nhiên"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Setup ánh sáng</span>
              <input
                type="text"
                value={newLightingSpec}
                onChange={(e) => setNewLightingSpec(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs text-[#A1A1AA]">Mô tả chi tiết để khách tham khảo</span>
            <textarea
              rows={2}
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Mô tả ý tưởng, gợi ý trang phục, bối cảnh phù hợp..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
            />
          </label>

          {/* Dropzone for Concept Photos */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleStageConceptPhotos(e.dataTransfer.files);
            }}
            className="p-5 rounded-xl border border-dashed border-white/20 bg-[#070709]/80 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#E5A93C] flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#F5F4F0]">
                    {isProcessing ? 'Đang xử lý ảnh...' : 'Kéo thả hoặc chọn ảnh của Concept (JPG, PNG, WebP)'}
                  </div>
                  <div className="text-xs text-[#A1A1AA] mt-0.5">
                    Đã chọn <span className="text-[#E5A93C] font-mono tabular-nums">{stagedImages.length}</span> ảnh
                  </div>
                </div>
              </div>

              <input
                ref={newConceptFilesRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleStageConceptPhotos(e.target.files)}
              />
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => newConceptFilesRef.current?.click()}
                  className="px-4 py-2 rounded-lg border border-white/20 text-xs font-medium text-[#F5F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
                >
                  Chọn ảnh từ máy
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-4 py-2 rounded-lg bg-[#E5A93C] text-[#070709] text-xs font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
                >
                  Lưu &amp; Hiển thị Concept
                </button>
              </div>
            </div>

            {stagedImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
                {stagedImages.map((src, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-white/15">
                    <img src={src} alt={`Ảnh xem trước ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setStagedImages((prev) => prev.filter((_, idx) => idx !== i))}
                      aria-label="Gỡ ảnh"
                      className="absolute top-1 right-1 w-6 h-6 rounded bg-black/75 text-white hover:text-rose-400 flex items-center justify-center"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Danh mục</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Exclude<ConceptCategory, 'all'>)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
              >
                {CONCEPT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Gắn vào Concept</span>
              <select
                value={selectedConceptId}
                onChange={(e) => setSelectedConceptId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] focus:outline-none focus:border-[#E5A93C]"
              >
                <option value="">Hiển thị ở Album riêng</option>
                {allConcepts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.index}. {c.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Tiêu đề ảnh</span>
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="VD: Lookbook Studio"
                className="w-full px-3 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] placeholder:text-white/30 focus:outline-none focus:border-[#E5A93C]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A1A1AA]">Thông số máy / EXIF</span>
              <input
                type="text"
                value={exifInput}
                onChange={(e) => setExifInput(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-[#F5F4F0] font-mono focus:outline-none focus:border-[#E5A93C]"
              />
            </label>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleAttachFilesSelected(e.dataTransfer.files);
            }}
            className="p-6 rounded-xl border border-dashed border-white/20 bg-[#070709]/80 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#E5A93C] flex items-center justify-center shrink-0">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-medium text-[#F5F4F0]">
                  {isProcessing ? 'Đang tối ưu & lưu ảnh...' : 'Tải lên nhiều ảnh hoặc kéo thả vào đây'}
                </div>
                <div className="text-xs text-[#A1A1AA] mt-0.5">Hỗ trợ JPG, PNG, WebP (tối đa 12 ảnh/lần)</div>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleAttachFilesSelected(e.target.files)}
            />
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-lg bg-[#E5A93C] text-[#070709] text-sm font-semibold hover:bg-[#f0b94f] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              Chọn ảnh từ máy
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className={`px-4 py-3 rounded-lg text-sm border ${
            feedback.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/30 text-rose-200'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Custom Concepts & Uploaded Items Summary */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
          <ImageIcon className="w-4 h-4 text-[#E5A93C]" />
          <span>
            Đang có <strong className="text-[#F5F4F0] font-mono tabular-nums">{customConcepts.length}</strong> Concept
            tự tạo &amp; <strong className="text-[#F5F4F0] font-mono tabular-nums">{items.length}</strong> ảnh thực tế
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={importJsonRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => handleImportJson(e.target.files)}
          />
          <button
            type="button"
            onClick={() => importJsonRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs text-[#D4D4D8] hover:border-white/30 transition-colors whitespace-nowrap"
          >
            <span>Nhập bản sao lưu</span>
          </button>
          {(items.length > 0 || customConcepts.length > 0) && (
            <>
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs text-[#D4D4D8] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Xuất JSON</span>
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/30 text-xs text-rose-300 hover:bg-rose-950/40 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            </>
          )}
        </div>
      </div>

      {customConcepts.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {customConcepts.map((c) => (
            <div
              key={c.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#070709] border border-white/15 text-xs text-[#F5F4F0]"
            >
              <span>{c.title}</span>
              <button
                type="button"
                onClick={() => onDeleteCustomConcept(c.id)}
                aria-label={`Xóa concept ${c.title}`}
                className="text-[#A1A1AA] hover:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-[#070709]"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                <div className="text-[11px] text-white truncate">{item.title}</div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label={`Xóa ${item.title}`}
                className="absolute top-1.5 right-1.5 w-7 h-7 rounded-md bg-black/75 border border-white/20 text-white/80 hover:text-rose-400 hover:border-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
