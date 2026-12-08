import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileCode2,
  FilePlus2,
  Search,
} from 'lucide-react';
import {
  MUSANNEF_EDITION_META,
  MUSANNEF_FIQH_BOOKS,
  type MusannefAtharRecord,
  type MusannefKitabId,
} from '../data/musannefIbnEbiSeybe';
import { SAHABE_PROFILES } from '../data/sahabeGorusleri';
import { buildMusannefShamelaSearchUrl } from '../data/shamelaCitations';
import {
  MusannefParser,
  SHAMELA_SAMPLE_EXCERPTS,
  type ParsedShamelaNarration,
} from '../services/musannefParser';
import type { FiqhDomain } from '../types/fiqh';

export interface MusannefAsarPanelProps {
  onOpenSahabe: (sahabeId: string) => void;
  onOpenOpinion: (sahabeId: string, opinionId: string) => void;
  onOpenDebate: (debateCode: string) => void;
  onSaveAtharNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

export function MusannefAsarPanel({
  onOpenSahabe,
  onOpenOpinion,
  onOpenDebate,
  onSaveAtharNote,
}: MusannefAsarPanelProps) {
  const [selectedKitab, setSelectedKitab] = useState<'all' | MusannefKitabId>('all');
  const [selectedSahabeId, setSelectedSahabeId] = useState<'all' | string>('all');
  const [query, setQuery] = useState('');
  const [savedId, setSavedId] = useState<string | null>(null);
  const [parserOpen, setParserOpen] = useState(false);
  const [rawShamelaInput, setRawShamelaInput] = useState(SHAMELA_SAMPLE_EXCERPTS[0].rawText);
  const [parsedNarrations, setParsedNarrations] = useState<ParsedShamelaNarration[]>(() =>
    MusannefParser.parseRawShamelaText(SHAMELA_SAMPLE_EXCERPTS[0].rawText),
  );

  const curatedAthar = useMemo(() => MusannefParser.getCuratedAtharWithIsnads(), []);

  const kitabCounts = useMemo(() => {
    const map: Record<string, number> = { all: curatedAthar.length };
    for (const item of curatedAthar) {
      map[item.kitabId] = (map[item.kitabId] ?? 0) + 1;
    }
    return map;
  }, [curatedAthar]);

  const filteredAthar = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return curatedAthar.filter((item) => {
      if (selectedKitab !== 'all' && item.kitabId !== selectedKitab) return false;
      if (selectedSahabeId !== 'all' && item.sahabeId !== selectedSahabeId) return false;
      if (!q) return true;
      const hay = [
        item.code,
        item.sahabeName,
        item.kitabTr,
        item.kitabAr,
        item.babTr,
        item.babAr,
        item.isnadSummary,
        item.arabicText,
        item.turkishTranslation,
        item.fiqhSignificance,
      ]
        .join(' ')
        .toLocaleLowerCase('tr');
      return hay.includes(q);
    });
  }, [curatedAthar, selectedKitab, selectedSahabeId, query]);

  const handleRunParser = (text: string) => {
    setRawShamelaInput(text);
    setParsedNarrations(MusannefParser.parseRawShamelaText(text));
  };

  const handleSaveParsedNarration = (item: ParsedShamelaNarration) => {
    if (!onSaveAtharNote) return;
    const content = [
      `Kaynak: İbn Ebî Şeybe, el-Musannef (Shamela #9944 · MusannefParser)`,
      item.narrationNumber ? `Rivâyet No: ${item.narrationNumber}` : '',
      item.kitabAr ? `Kitâb: ${item.kitabTr} (${item.kitabAr})` : `Kitâb: ${item.kitabTr}`,
      item.babAr ? `Bâb: ${item.babAr}` : '',
      `Tespit Edilen Sahâbî: ${item.detectedSahabeName}`,
      item.isnadChain.length > 0 ? `Ayrıştırılan İsnad: ${item.isnadChain.join(' ← ')}` : '',
      '',
      `Arapça Metin:\n${item.matnAr}`,
      '',
      `Shamela.ws Arama: ${item.shamelaSearchUrl}`,
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    onSaveAtharNote(
      `el-Musannef${item.narrationNumber ? ` #${item.narrationNumber}` : ''} · ${item.detectedSahabeName}`,
      item.domain,
      `İbn Ebî Şeybe, el-Musannef, ${item.kitabTr}${item.narrationNumber ? ` (No: ${item.narrationNumber})` : ''}`,
      content,
    );
    setSavedId(item.id);
    window.setTimeout(() => setSavedId(null), 2200);
  };

  const activeKitabGuide = useMemo(
    () =>
      selectedKitab === 'all'
        ? null
        : MUSANNEF_FIQH_BOOKS.find((b) => b.id === selectedKitab) ?? null,
    [selectedKitab],
  );

  const handleSave = (item: MusannefAtharRecord) => {
    if (!onSaveAtharNote) return;
    const kitabMeta = MUSANNEF_FIQH_BOOKS.find((b) => b.id === item.kitabId);
    const content = [
      `Kaynak: İbn Ebî Şeybe, el-Musannef · ${item.kitabTr} · ${item.volumeRef}`,
      `Bâb: ${item.babTr} (${item.babAr})`,
      `Sahâbî: ${item.sahabeName}`,
      `İsnad Özeti: ${item.isnadSummary}`,
      '',
      `Arapça Mevkûf Metin:\n${item.arabicText}`,
      '',
      `Türkçe Tercüme:\n${item.turkishTranslation}`,
      '',
      `Fıkhî Önemi:\n${item.fiqhSignificance}`,
      '',
      `Shamela.ws: ${MUSANNEF_EDITION_META.shamelaBookUrl}`,
    ].join('\n');

    onSaveAtharNote(
      `${item.code} · el-Musannef (${item.sahabeName}): ${item.babTr}`,
      kitabMeta?.domain ?? 'Genel Not',
      `İbn Ebî Şeybe, el-Musannef, ${item.volumeRef} (Shamela #${MUSANNEF_EDITION_META.shamelaBookId})`,
      content,
    );
    setSavedId(item.id);
    window.setTimeout(() => setSavedId(null), 2200);
  };

  return (
    <section aria-label="Musannef İbn Ebî Şeybe Sahâbe Âsârı" className="space-y-8">
      {/* Archival Source Dossier Banner */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-[#EFEAE0]">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#14532D]">
              Ana Âsâr Kaynağı · Shamela.ws Kitap No:{' '}
              <span className="font-mono tabular-nums">#{MUSANNEF_EDITION_META.shamelaBookId}</span>{' '}
              · {MUSANNEF_EDITION_META.volumes}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug headline-balance">
              {MUSANNEF_EDITION_META.titleTr}
            </h2>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {MUSANNEF_EDITION_META.methodologyNote}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            <p dir="rtl" lang="ar" className="font-serif text-xl sm:text-2xl text-[#57534E]">
              {MUSANNEF_EDITION_META.titleAr}
            </p>
            <a
              href={MUSANNEF_EDITION_META.shamelaBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Shamela.ws’de Kitabı Aç (#9944)</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Edition Metadata Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <dt className="text-[#78716C] font-medium">Müellif</dt>
            <dd className="mt-0.5 text-[#1C1917] leading-snug">{MUSANNEF_EDITION_META.author}</dd>
          </div>
          <div>
            <dt className="text-[#78716C] font-medium">Esas Alınan Tahkik</dt>
            <dd className="mt-0.5 text-[#1C1917] leading-snug">{MUSANNEF_EDITION_META.editor}</dd>
          </div>
          <div>
            <dt className="text-[#78716C] font-medium">Baskı Künyesi</dt>
            <dd className="mt-0.5 text-[#1C1917] leading-snug">
              {MUSANNEF_EDITION_META.publisherAndYear}
            </dd>
          </div>
          <div>
            <dt className="text-[#78716C] font-medium">Rivâyet Hacmi</dt>
            <dd className="mt-0.5 text-[#1C1917] leading-snug tabular-nums">
              {MUSANNEF_EDITION_META.approxNarrationCount}
            </dd>
          </div>
        </dl>
      </div>

      {/* Interactive Shamela.ws Raw Text Parser (MusannefParser) */}
      <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
        <button
          type="button"
          onClick={() => setParserOpen((prev) => !prev)}
          aria-expanded={parserOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F3] transition-colors cursor-pointer"
        >
          <div className="flex items-start gap-3 min-w-0">
            <FileCode2 className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-serif font-semibold text-[#1C1917]">
                Shamela.ws Ham Metin Ayrıştırıcı (MusannefParser)
              </p>
              <p className="mt-0.5 text-xs text-[#57534E]">
                shamela.ws/book/9944 üzerinden kopyaladığınız Arapça el-Musannef rivâyetlerini
                kitâb, bâb, isnad zinciri, sahâbî ve metin olarak otomatik ayrıştırın.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] whitespace-nowrap shrink-0">
            <span>{parserOpen ? 'Paneli Gizle' : 'Ayrıştırıcıyı Aç'}</span>
            {parserOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
        </button>

        {parserOpen && (
          <div className="px-5 pb-5 pt-4 border-t border-[#EFEAE0] space-y-4 bg-[#FAF8F3]/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[#78716C] mr-1">Örnek Pasajlar:</span>
                {SHAMELA_SAMPLE_EXCERPTS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleRunParser(sample.rawText)}
                    className="px-2.5 py-1 text-xs font-medium text-[#1E3A5F] bg-white border border-[#D6CEBE] hover:border-[#1E3A5F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setRawShamelaInput('');
                  setParsedNarrations([]);
                }}
                className="text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Temizle
              </button>
            </div>

            <div className="space-y-2">
              <label htmlFor="musannef-raw-shamela-input" className="block text-xs font-medium text-[#44403C]">
                Shamela.ws Arapça Metni (Kitâb, Bâb ve Rivâyet Numarası ile yapıştırın)
              </label>
              <textarea
                id="musannef-raw-shamela-input"
                dir="rtl"
                lang="ar"
                rows={5}
                value={rawShamelaInput}
                onChange={(e) => setRawShamelaInput(e.target.value)}
                placeholder="كتاب الحدود&#10;باب ...&#10;28895 - حدثنا وكيع عن سفيان ... عن عمر قال: ..."
                className="w-full bg-white border border-[#D6CEBE] rounded-md p-3 font-serif text-base text-[#1C1917] leading-relaxed focus:outline-2 focus:outline-[#14532D]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#57534E] font-mono tabular-nums">
                  {parsedNarrations.length} rivâyet ayrıştırıldı
                </p>
                <button
                  type="button"
                  onClick={() => handleRunParser(rawShamelaInput)}
                  className="px-4 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Metni Ayrıştır
                </button>
              </div>
            </div>

            {parsedNarrations.length > 0 && (
              <div className="space-y-3 pt-2">
                {parsedNarrations.map((narration) => {
                  const isSaved = savedId === narration.id;
                  return (
                    <div
                      key={narration.id}
                      className="bg-white border border-[#E3DDD1] rounded-md p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#EFEAE0] text-xs">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#57534E]">
                          {narration.narrationNumber && (
                            <>
                              <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                                #{narration.narrationNumber}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          {narration.detectedSahabeId ? (
                            <button
                              type="button"
                              onClick={() => onOpenSahabe(narration.detectedSahabeId!)}
                              className="font-semibold text-[#1C1917] hover:text-[#14532D] hover:underline cursor-pointer"
                            >
                              {narration.detectedSahabeName}
                            </button>
                          ) : (
                            <span className="font-semibold text-[#1C1917]">
                              {narration.detectedSahabeName}
                            </span>
                          )}
                          <span aria-hidden="true">·</span>
                          <span>{narration.kitabTr}</span>
                          <span aria-hidden="true">·</span>
                          <span>{narration.domain}</span>
                        </div>
                        {(narration.kitabAr || narration.babAr) && (
                          <p dir="rtl" lang="ar" className="font-serif text-xs text-[#78716C]">
                            {[narration.kitabAr, narration.babAr].filter(Boolean).join(' — ')}
                          </p>
                        )}
                      </div>

                      {narration.isnadChain.length > 0 && (
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          <span className="font-semibold text-[#44403C]">Ayrıştırılan İsnad: </span>
                          <span dir="rtl" lang="ar" className="font-serif text-sm text-[#292524]">
                            {narration.isnadChain.join(' ← ')}
                          </span>
                        </p>
                      )}

                      <p
                        dir="rtl"
                        lang="ar"
                        className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md px-3.5 py-2.5 font-serif text-base sm:text-lg text-[#1C1917] text-right leading-loose"
                      >
                        {narration.matnAr}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <a
                          href={narration.shamelaSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap"
                        >
                          <span>Shamela.ws’de Doğrula</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>

                        {onSaveAtharNote && (
                          <button
                            type="button"
                            onClick={() => handleSaveParsedNarration(narration)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSaved
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                            }`}
                          >
                            {isSaved ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Defterim’e Kaydedildi</span>
                              </>
                            ) : (
                              <>
                                <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Defterim’e Kaydet</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter & 10-Kitab Navigation Bar */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
        {/* Row 1: Kitab Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
              el-Musannef Kitâbı:
            </span>
            <button
              type="button"
              onClick={() => setSelectedKitab('all')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                selectedKitab === 'all'
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
              }`}
            >
              Tümü ({kitabCounts.all})
            </button>
            {MUSANNEF_FIQH_BOOKS.map((book) => {
              const active = selectedKitab === book.id;
              const count = kitabCounts[book.id] ?? 0;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setSelectedKitab(book.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                  }`}
                >
                  {book.kitabTr} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Bâb, sahâbî, isnad veya metin ara..."
              aria-label="Musannef âsârı içinde ara"
              className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-1.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        {/* Row 2: Companion Filter */}
        <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
              Sahâbî:
            </span>
            <button
              type="button"
              onClick={() => setSelectedSahabeId('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSahabeId === 'all'
                  ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                  : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
              }`}
            >
              Tümü
            </button>
            {SAHABE_PROFILES.map((s) => {
              const active = selectedSahabeId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSahabeId(s.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                      : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
                  }`}
                >
                  {s.name.split(' b. ')[0].replace(' bint Ebî Bekir', '')}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#78716C] font-mono tabular-nums">
            {filteredAthar.length} / {curatedAthar.length} mevkûf eser listeleniyor
          </p>
        </div>

        {/* Active Kitab Contextual Strip */}
        {activeKitabGuide && (
          <div className="pt-3 border-t border-[#EFEAE0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-[#FAF8F3] px-3.5 py-2.5 rounded-md">
            <div>
              <span className="font-semibold text-[#1C1917]">
                {activeKitabGuide.kitabTr} ({activeKitabGuide.volumeHint})
              </span>{' '}
              <span dir="rtl" lang="ar" className="font-serif text-[#57534E] mx-1">
                {activeKitabGuide.kitabAr}
              </span>
              <span className="text-[#57534E]">— {activeKitabGuide.highlightTopics}</span>
            </div>
            <a
              href={activeKitabGuide.shamelaSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Bu Kitâbı Shamela’da Ara</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Athar Cards List */}
      {filteredAthar.length === 0 ? (
        <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md px-5">
          <BookOpen className="w-6 h-6 text-[#78716C] mx-auto mb-2" aria-hidden="true" />
          <p className="font-serif text-xl text-[#1C1917]">
            Seçili kitâb veya aramayla eşleşen mevkûf eser bulunamadı
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            Bu kitâbın tüm bablarını doğrudan Shamela.ws (#9944) üzerinden tarayabilir veya
            filtreleri temizleyebilirsiniz.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedKitab('all');
                setSelectedSahabeId('all');
                setQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
            >
              Filtreleri Temizle
            </button>
            {activeKitabGuide && (
              <a
                href={activeKitabGuide.shamelaSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#14532D] bg-[#FAF8F3] border border-[#D6CEBE] rounded-md hover:border-[#14532D]"
              >
                <span>{activeKitabGuide.kitabTr}’ı Shamela’da Aç</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredAthar.map((item) => {
            const isSaved = savedId === item.id;
            const shamelaSearchUrl = buildMusannefShamelaSearchUrl(item.shamelaSearchQuery);

            return (
              <article
                key={item.id}
                className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-4"
              >
                {/* Unboxed Top Metadata Line */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                    <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                      {item.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenSahabe(item.sahabeId)}
                      className="font-semibold text-[#1C1917] hover:text-[#14532D] hover:underline cursor-pointer"
                    >
                      {item.sahabeName}
                    </button>
                    <span aria-hidden="true">·</span>
                    <span>{item.kitabTr}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] tabular-nums">{item.volumeRef}</span>
                  </div>

                  <p dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C] shrink-0">
                    {item.kitabAr} — {item.babAr}
                  </p>
                </div>

                {/* Bab Heading & Isnad */}
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                    {item.babTr}
                  </h3>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    <span className="font-semibold text-[#44403C]">İsnad Zinciri: </span>
                    {item.parsedIsnad.join(' ← ')}
                  </p>
                </div>

                {/* Arabic Mevkuf Text & Turkish Translation */}
                <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-3">
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-serif text-lg sm:text-xl text-[#1C1917] leading-loose text-right"
                  >
                    {item.arabicText}
                  </p>
                  <p className="pt-3 border-t border-[#E3DDD1] text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {item.turkishTranslation}
                  </p>
                </div>

                <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                  <span className="font-semibold text-[#1E3A5F]">Fıkhî Önemi: </span>
                  {item.fiqhSignificance}
                </p>

                {/* Footer Links & Actions */}
                <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <a
                      href={shamelaSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap"
                    >
                      <span>Rivâyeti Shamela.ws’de Ara</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={MUSANNEF_EDITION_META.shamelaBookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] hover:underline whitespace-nowrap"
                    >
                      <span>el-Musannef (#9944)</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {item.linkedOpinionId && (
                      <button
                        type="button"
                        onClick={() => onOpenOpinion(item.sahabeId, item.linkedOpinionId!)}
                        className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>İlgili Fetvâya Git</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {item.linkedDebateCode && (
                      <button
                        type="button"
                        onClick={() => onOpenDebate(item.linkedDebateCode!)}
                        className="inline-flex items-center gap-1 font-medium text-[#9A3412] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>İhtilaf ({item.linkedDebateCode})</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {onSaveAtharNote && (
                      <button
                        type="button"
                        onClick={() => handleSave(item)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSaved
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Defterim’e Kaydedildi</span>
                          </>
                        ) : (
                          <>
                            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Defterim’e Kaydet</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 10-Book Structural Index Grid for Quick Shamela Navigation */}
      <div className="pt-6 border-t border-[#E3DDD1] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
            el-Musannef (İbn Ebî Şeybe) Ana Fıkıh Kitapları Fihristi
          </h3>
          <span className="text-xs text-[#78716C]">
            Kemâl Yûsuf el-Hût neşri (7 Cilt) · Shamela.ws #9944
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MUSANNEF_FIQH_BOOKS.map((book) => (
            <div
              key={book.id}
              className="bg-white border border-[#E3DDD1] rounded-md p-4 flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-base font-semibold text-[#1C1917]">
                    {book.kitabTr}{' '}
                    <span className="font-mono text-[11px] font-normal text-[#78716C] tabular-nums">
                      ({book.volumeHint})
                    </span>
                  </p>
                  <span dir="rtl" lang="ar" className="font-serif text-sm text-[#57534E] shrink-0">
                    {book.kitabAr}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#57534E] leading-relaxed">
                  {book.highlightTopics}
                </p>
              </div>
              <div className="pt-2 border-t border-[#EFEAE0] flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedKitab(book.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                >
                  Seçkide Filtrele ({kitabCounts[book.id] ?? 0})
                </button>
                <a
                  href={book.shamelaSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                >
                  <span>Shamela’da Ara</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
