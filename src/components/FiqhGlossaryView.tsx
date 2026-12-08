import { useMemo, useState } from 'react';
import { BookOpenText, RotateCcw, Search } from 'lucide-react';
import { SCHOLARLY_GLOSSARY } from '../data/scholarlyTerms';
import { GlossaryText } from './GlossaryText';

const SAMPLE_PASSAGES: { id: string; label: string; text: string }[] = [
  {
    id: 'usul',
    label: 'Usûl ve İstinbat Örneği',
    text: 'Bir fıkıh meselesinde açık bir nass bulunmadığında müçtehit, ortak illet üzerinden kıyas veya ağır meşakkat ve mefsedet doğuyorsa istihsan ile mesâlih-i mürsele yoluna başvurur. İki delil arasında zahirî teâruz görülürse önce cem’ ve te’lîf, mümkün değilse tercih yahut tarihî sırası sabit ise nesih işletilir; nihai hüküm ise tahkîku’l-menât ve meâlât denetiminden geçirilir.',
  },
  {
    id: 'muamelat',
    label: 'Muamelat ve Akitler Örneği',
    text: 'İslam borçlar hukukunda sahih bir akit; ribâ, garar ve fâsid şartlardan arındırılmış karşılıklı rızaya dayanır. Selem ve istisnâ’ sözleşmeleri toplumsal hâcet ve yerleşik örf gereği istihsanen meşru kılınırken, îyne satışı gibi ribâya kapı aralayan işlemler sedd-i zerâi’ ilkesiyle yasaklanmıştır.',
  },
  {
    id: 'ibadet-aile',
    label: 'İbadet ve Aile Hukuku Örneği',
    text: 'Yolculukta farz namazların kasr edilmesi meşakkat ve teysîr ilkesinin bir ruhsatı iken, zekât yükümlülüğü nisâb miktarına ulaşmaya bağlıdır. Aile hukukunda ise mehir kadının aslî hakkıdır; boşanma sonrası iddet ve nafaka hükümleri tarafların haklarını koruma makâsıdıyla düzenlenir.',
  },
];

function getTurkishInitial(term: string): string {
  const first = term.trim().charAt(0).toLocaleUpperCase('tr');
  if (first === 'Â') return 'A';
  if (first === 'Î') return 'İ';
  if (first === 'Û') return 'U';
  return first;
}

export function FiqhGlossaryView() {
  const [query, setQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('Tümü');
  const [selectedLetter, setSelectedLetter] = useState<string>('Tümü');
  const [activeSampleId, setActiveSampleId] = useState<string>(SAMPLE_PASSAGES[0].id);
  const [customText, setCustomText] = useState<string>(SAMPLE_PASSAGES[0].text);
  const [editSandbox, setEditSandbox] = useState<boolean>(false);

  const domains = useMemo(() => {
    const unique = Array.from(new Set(SCHOLARLY_GLOSSARY.map((item) => item.domain)));
    return ['Tümü', ...unique.sort((a, b) => a.localeCompare(b, 'tr'))];
  }, []);

  const letters = useMemo(() => {
    const unique = Array.from(
      new Set(SCHOLARLY_GLOSSARY.map((item) => getTurkishInitial(item.term))),
    );
    return ['Tümü', ...unique.sort((a, b) => a.localeCompare(b, 'tr'))];
  }, []);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return SCHOLARLY_GLOSSARY.filter((item) => {
      if (selectedDomain !== 'Tümü' && item.domain !== selectedDomain) return false;
      if (selectedLetter !== 'Tümü' && getTurkishInitial(item.term) !== selectedLetter) {
        return false;
      }
      if (!q) return true;
      return (
        item.term.toLocaleLowerCase('tr').includes(q) ||
        item.arabic.toLocaleLowerCase('tr').includes(q) ||
        item.root.toLocaleLowerCase('tr').includes(q) ||
        item.domain.toLocaleLowerCase('tr').includes(q) ||
        item.definition.toLocaleLowerCase('tr').includes(q) ||
        (item.nuance?.toLocaleLowerCase('tr').includes(q) ?? false)
      );
    }).sort((a, b) => a.term.localeCompare(b.term, 'tr'));
  }, [query, selectedDomain, selectedLetter]);

  const hasFilter = query.trim() !== '' || selectedDomain !== 'Tümü' || selectedLetter !== 'Tümü';

  const handleSelectSample = (id: string) => {
    const found = SAMPLE_PASSAGES.find((s) => s.id === id);
    if (!found) return;
    setActiveSampleId(id);
    setCustomText(found.text);
  };

  return (
    <section className="space-y-8">
      {/* Live Interactive Tooltip / Popover Preview Box */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#14532D] mb-1">
              <BookOpenText className="w-4 h-4" aria-hidden="true" />
              <span>Canlı Metin İçi Terim Önizlemesi</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Noktalı Altı Çizili Terimlerin Üzerine Gelin veya Tıklayın
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#57534E]">
              Platform genelindeki tüm mesele, usûl rehberi, kaide ve ihtilaf metinlerinde geçen{' '}
              <span className="font-mono tabular-nums font-medium text-[#1C1917]">
                {SCHOLARLY_GLOSSARY.length}
              </span>{' '}
              fıkıh terimi otomatik algılanır; imleçle üzerine gelindiğinde tanım penceresi açılır,
              tıklandığında sabitlenir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Örnek fıkıh metinleri"
              className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
            >
              {SAMPLE_PASSAGES.map((sample) => {
                const active = activeSampleId === sample.id && !editSandbox;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setEditSandbox(false);
                      handleSelectSample(sample.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {sample.label.replace(' Örneği', '')}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setEditSandbox((prev) => !prev)}
              className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                editSandbox
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:bg-[#F1EDE4]'
              }`}
            >
              {editSandbox ? 'Önizlemeye Dön' : 'Kendi Metnini Dene'}
            </button>
          </div>
        </div>

        {editSandbox && (
          <div className="space-y-1.5">
            <label
              htmlFor="glossary-sandbox-input"
              className="block text-xs font-medium text-[#57534E]"
            >
              Fıkıh terimleri içeren bir cümle yazın; aşağıdaki metinde terimler anlık olarak
              işaretlenecektir:
            </label>
            <textarea
              id="glossary-sandbox-input"
              rows={3}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3.5 py-2.5 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        )}

        <div className="p-5 bg-[#FAF8F3] border border-[#EFEAE0] rounded-md">
          <p className="font-serif text-lg sm:text-[19px] text-[#1C1917] leading-[1.85]">
            <GlossaryText text={customText} />
          </p>
        </div>
      </div>

      {/* Dictionary Filters & Alphabetical Rail */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#57534E] tabular-nums">
            <span>
              <strong className="text-[#1C1917]">{filteredTerms.length}</strong> /{' '}
              {SCHOLARLY_GLOSSARY.length} fıkıh ıstılahı listeleniyor
            </span>
            {hasFilter && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedDomain('Tümü');
                    setSelectedLetter('Tümü');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Filtreyi Sıfırla</span>
                </button>
              </>
            )}
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Terim, Arapça, kök veya tanım ara..."
              aria-label="Fıkıh terimleri sözlüğünde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        {/* Domain Filter Controls */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {domains.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        {/* Alphabetical Letter Index */}
        <div
          aria-label="Alfabetik harf dizini"
          className="flex flex-wrap items-center gap-1 pt-2 border-t border-[#E3DDD1]"
        >
          {letters.map((letter) => {
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#57534E] hover:bg-[#F1EDE4] hover:text-[#1C1917]'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline-Separated Dictionary Entries */}
      {filteredTerms.length === 0 ? (
        <div className="py-14 text-center bg-white border border-[#E3DDD1] rounded-md">
          <p className="font-serif text-2xl text-[#1C1917]">Aranan fıkıh ıstılahı bulunamadı</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedDomain('Tümü');
              setSelectedLetter('Tümü');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
          >
            Tüm Terimleri Göster
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E3DDD1] border-y border-[#E3DDD1]">
          {filteredTerms.map((item) => (
            <div
              key={item.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3">
                <div className="flex items-baseline justify-between md:block gap-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                    {item.term}
                  </h3>
                  <span dir="rtl" lang="ar" className="font-serif text-lg text-[#57534E]">
                    {item.arabic}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#78716C]">
                  Kök: <span className="font-mono">{item.root}</span> · {item.domain}
                </p>
              </div>

              <div className="md:col-span-9">
                <p className="text-[15px] text-[#292524] leading-relaxed">
                  <GlossaryText text={item.definition} />
                </p>
                {item.nuance && (
                  <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
                    <span className="font-semibold text-[#14532D]">Not: </span>
                    <GlossaryText text={item.nuance} />
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
