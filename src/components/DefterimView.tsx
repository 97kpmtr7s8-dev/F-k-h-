import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  PenLine,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FIQH_MESELELER } from '../data/meseleler';
import { MECELLE_KAIDELERI } from '../data/usulAndKaideler';
import type { FiqhDomain, FiqhMesele, ResearchNote } from '../types/fiqh';
import {
  DefterimDateConverterPanel,
  type ConvertedDateNotePayload,
} from './DefterimDateConverterPanel';

interface DefterimViewProps {
  bookmarkedMeseleIds: string[];
  bookmarkedKaideIds: string[];
  notes: ResearchNote[];
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenKaide: (kaideId: string) => void;
  onToggleMeseleBookmark: (id: string) => void;
  onToggleKaideBookmark: (id: string) => void;
  onAddNote: (note: Omit<ResearchNote, 'id' | 'updatedAt'>) => void;
  onUpdateNote: (id: string, patch: Partial<Omit<ResearchNote, 'id'>>) => void;
  onDeleteNote: (id: string) => void;
}

const NOTE_DOMAINS: (FiqhDomain | 'Genel Not')[] = [
  'Genel Not',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

export function DefterimView({
  bookmarkedMeseleIds,
  bookmarkedKaideIds,
  notes,
  onOpenMesele,
  onOpenKaide,
  onToggleMeseleBookmark,
  onToggleKaideBookmark,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: DefterimViewProps) {
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState<FiqhDomain | 'Genel Not'>('Muamelat');
  const [citationRef, setCitationRef] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [exportMessage, setExportMessage] = useState('');
  const noteFormRef = useRef<HTMLFormElement | null>(null);

  const savedMeseleler = FIQH_MESELELER.filter((m) => bookmarkedMeseleIds.includes(m.id));
  const savedKaideler = MECELLE_KAIDELERI.filter((k) => bookmarkedKaideIds.includes(k.id));

  const resetForm = () => {
    setTitle('');
    setDomain('Muamelat');
    setCitationRef('');
    setContent('');
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    if (editingId) {
      onUpdateNote(editingId, {
        title: title.trim(),
        domain,
        citationRef: citationRef.trim(),
        content: content.trim(),
      });
    } else {
      onAddNote({
        title: title.trim(),
        domain,
        citationRef: citationRef.trim(),
        content: content.trim(),
      });
    }
    resetForm();
  };

  const handleStartEdit = (note: ResearchNote) => {
    setEditingId(note.id);
    setTitle(note.title);
    setDomain(note.domain);
    setCitationRef(note.citationRef);
    setContent(note.content);
    noteFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleInsertConvertedDate = (payload: ConvertedDateNotePayload) => {
    setTitle((prev) => (prev.trim() ? prev : payload.title));
    setCitationRef((prev) =>
      prev.trim() ? `${prev.trim()} · ${payload.citationRef}` : payload.citationRef,
    );
    setContent((prev) =>
      prev.trim() ? `${prev.trim()}\n\n${payload.inlineStamp}` : payload.fullContent,
    );
    noteFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleSaveConvertedDateNote = (payload: ConvertedDateNotePayload) => {
    onAddNote({
      title: payload.title,
      domain: 'Genel Not',
      citationRef: payload.citationRef,
      content: payload.fullContent,
    });
  };

  const handleExportDossier = () => {
    const lines: string[] = [
      '# Mîzân — İslam Fıkhı Araştırma Dosyası',
      '',
      `Oluşturulma Tarihi: ${new Date().toLocaleDateString('tr-TR')}`,
      '',
      '## 1. Kayıtlı Mukayeseli Meseleler',
      ...(savedMeseleler.length > 0
        ? savedMeseleler.map(
            (m) => `- **${m.code} — ${m.title}** (${m.domain}): ${m.summary}`,
          )
        : ['- Kayıtlı mesele bulunmuyor.']),
      '',
      '## 2. Kayıtlı Mecelle Küllî Kaideleri',
      ...(savedKaideler.length > 0
        ? savedKaideler.map(
            (k) => `- **Madde ${k.articleNumber}**: "${k.turkishText}" — ${k.modernMeaning}`,
          )
        : ['- Kayıtlı kaide bulunmuyor.']),
      '',
      '## 3. Araştırma Notları ve Şerhler',
      ...(notes.length > 0
        ? notes.flatMap((n) => [
            `### ${n.title} (${n.domain})`,
            n.citationRef ? `*Kaynak / Referans:* ${n.citationRef}` : '',
            n.content,
            '',
          ])
        : ['- Henüz not eklenmedi.']),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mizan-fikih-arastirma-defteri.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportMessage('Dosya Markdown (.md) olarak indirildi.');
    setTimeout(() => setExportMessage(''), 3000);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-12">
      {/* Header */}
      <section className="pb-8 border-b border-[#E3DDD1] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#57534E] mb-3">
            Kişisel Çalışma Alanı · Tarayıcıda Yerel Olarak Saklanır
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.1] headline-balance">
            Araştırma Defterim ve Kaynak Seçkisi
          </h1>
          <p className="mt-3 text-base text-[#44403C] leading-relaxed max-w-2xl">
            İşaretlediğiniz meseleleri, Mecelle kaidelerini ve şahsî tahkik notlarınızı bir arada
            toplayıp çalışma dosyası olarak dışa aktarın.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportDossier}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Dosyayı İndir (.md)</span>
          </button>
          {exportMessage && <span className="text-xs text-[#14532D]">{exportMessage}</span>}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Personal Research Notes Composer & List (7 cols) */}
        <section className="lg:col-span-7 space-y-8">
          {/* Note Editor Form */}
          <form
            ref={noteFormRef}
            onSubmit={handleSubmit}
            className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-4 scroll-mt-24"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {editingId ? 'Araştırma Notunu Düzenle' : 'Yeni Araştırma Notu Ekle'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>İptal</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8">
                <label
                  htmlFor="note-title"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Not Başlığı
                </label>
                <input
                  id="note-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Hanefî usûlünde istihsan ve örf ilişkisi"
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="note-domain"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Fıkıh Alanı
                </label>
                <select
                  id="note-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value as FiqhDomain | 'Genel Not')}
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  {NOTE_DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="note-citation"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                Kaynak / Cilt-Sayfa Referansı (İsteğe Bağlı)
              </label>
              <input
                id="note-citation"
                type="text"
                value={citationRef}
                onChange={(e) => setCitationRef(e.target.value)}
                placeholder="Örn: Serahsî, el-Mebsût, XII, 138; Mecelle md. 36"
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor="note-content"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                Tahkik ve Değerlendirme Metni
              </label>
              <textarea
                id="note-content"
                rows={4}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Mukayese bulgularınızı, delil tahlillerinizi veya soru başlıklarınızı kaydedin..."
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md p-3 text-sm text-[#1C1917] leading-relaxed focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#14532D] rounded-md transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{editingId ? 'Değişiklikleri Kaydet' : 'Notu Deftere Ekle'}</span>
              </button>
            </div>
          </form>

          {/* Notes List */}
          <div>
            <div className="flex items-baseline justify-between pb-3 border-b border-[#D6CEBE] mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Kayıtlı Notlarım
              </h2>
              <span className="font-mono text-xs text-[#78716C] tabular-nums">
                {notes.length} not
              </span>
            </div>

            {notes.length === 0 ? (
              <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md">
                <p className="text-sm text-[#57534E]">
                  Henüz bir araştırma notu eklemediniz. Yukarıdaki formdan ilk notunuzu
                  oluşturabilirsiniz.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {notes.map((note) => (
                  <article
                    key={note.id}
                    className="bg-white border border-[#E3DDD1] rounded-md p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold text-[#14532D]">{note.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {note.updatedAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(note)}
                          aria-label="Notu düzenle"
                          className="p-1.5 text-[#78716C] hover:text-[#1C1917] rounded cursor-pointer"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label="Notu sil"
                          className="p-1.5 text-[#78716C] hover:text-[#991B1B] rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
                      {note.title}
                    </h3>

                    {note.citationRef && (
                      <p className="mt-1 text-xs font-serif italic text-[#57534E]">
                        Kaynak: {note.citationRef}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-[#292524] leading-relaxed whitespace-pre-line">
                      {note.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right: Date Converter + Saved Meseleler & Kaideler (5 cols) */}
        <aside className="lg:col-span-5 space-y-8">
          {/* Integrated Hijri-Gregorian Date Converter for Research Notes */}
          <DefterimDateConverterPanel
            isEditingExistingNote={Boolean(editingId)}
            onInsertIntoActiveNote={handleInsertConvertedDate}
            onSaveAsNewNote={handleSaveConvertedDateNote}
          />

          {/* Bookmarked Meseleler */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-6">
            <div className="flex items-baseline justify-between pb-3 border-b border-[#EFEAE0] mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                İşaretli Meseleler
              </h2>
              <span className="font-mono text-xs text-[#78716C] tabular-nums">
                {savedMeseleler.length}
              </span>
            </div>

            {savedMeseleler.length === 0 ? (
              <p className="text-sm text-[#57534E] leading-relaxed">
                Meseleler arşivinden incelediğiniz dosyaları yer imiyle buraya ekleyebilirsiniz.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFEAE0]">
                {savedMeseleler.map((m) => (
                  <li key={m.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenMesele(m)}
                        className="text-left group flex-1 cursor-pointer"
                      >
                        <span className="block font-mono text-[11px] text-[#14532D] tabular-nums">
                          {m.code} · {m.domain}
                        </span>
                        <span className="block mt-0.5 font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D] leading-snug">
                          {m.title}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMeseleBookmark(m.id)}
                        aria-label="İşareti kaldır"
                        className="p-1.5 text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Bookmarked Mecelle Maxims */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-6">
            <div className="flex items-baseline justify-between pb-3 border-b border-[#EFEAE0] mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                İşaretli Mecelle Kaideleri
              </h2>
              <span className="font-mono text-xs text-[#78716C] tabular-nums">
                {savedKaideler.length}
              </span>
            </div>

            {savedKaideler.length === 0 ? (
              <p className="text-sm text-[#57534E] leading-relaxed">
                Kaideler bölümünden sık başvurduğunuz küllî kaideleri kaydedebilirsiniz.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFEAE0]">
                {savedKaideler.map((k) => (
                  <li key={k.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenKaide(k.id)}
                        className="text-left group flex-1 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#14532D] tabular-nums">
                          Madde {k.articleNumber}
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                        <span className="block mt-0.5 font-serif text-lg font-medium text-[#1C1917] group-hover:text-[#14532D] leading-snug">
                          {k.turkishText}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleKaideBookmark(k.id)}
                        aria-label="Kaide işaretini kaldır"
                        className="p-1.5 text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
