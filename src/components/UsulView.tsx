import { useEffect, useState } from 'react';
import { GitBranch, Shuffle } from 'lucide-react';
import type { ComparativeTopicId } from '../data/comparativeResearchFramework';
import type { ContemporaryCaseId } from '../data/contemporaryFiqhModel';
import { MADHHAB_META } from '../data/meseleler';
import { HUKUM_TAXONOMY, USUL_SOURCES } from '../data/usulAndKaideler';
import type { FiqhMesele, MadhhabId, UsulAcceptance } from '../types/fiqh';
import { ComparativeResearchFramework } from './ComparativeResearchFramework';
import { ContemporaryFiqhFramework } from './ContemporaryFiqhFramework';
import { DigitalFiqhMethodology } from './DigitalFiqhMethodology';
import { EditorialImage } from './EditorialImage';
import { GlossaryText } from './GlossaryText';
import { MethodologyStudyGuide } from './MethodologyStudyGuide';
import { UsulBilgiSinamaPanel } from './UsulBilgiSinamaPanel';

export type UsulSubTab =
  | 'karsilastirma'
  | 'model'
  | 'rehber'
  | 'dijital'
  | 'edille'
  | 'sinama';

const USUL_SOURCES_IN_MODEL = new Set([
  'kiyas',
  'istihsan',
  'mesalih-i-mursele',
  'orf',
  'sedd-i-zerai',
]);

const MADHHAB_IDS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

function getAcceptanceTone(level: UsulAcceptance): string {
  switch (level) {
    case 'Aslî Hüccet':
      return 'text-[#14532D] font-semibold';
    case 'Geniş Kabul':
      return 'text-[#1E3A5F] font-semibold';
    case 'Şartlı Kabul':
      return 'text-[#57534E] font-medium';
    case 'Farklı Tasnif / Red':
      return 'text-[#78716C] italic';
  }
}

interface UsulViewProps {
  initialSourceId?: string | null;
  initialSubTab?: UsulSubTab | null;
  initialCaseId?: ContemporaryCaseId | null;
  initialComparativeTopicId?: ComparativeTopicId | null;
  onOpenKaide?: (kaideId: string) => void;
  onOpenMesele?: (mesele: FiqhMesele) => void;
  onOpenSahabe?: (sahabeId: string) => void;
  onSaveOutlineToDefterim?: (title: string, content: string) => void;
}

export function UsulView({
  initialSourceId,
  initialSubTab,
  initialCaseId,
  initialComparativeTopicId,
  onOpenKaide,
  onOpenMesele,
  onOpenSahabe,
  onSaveOutlineToDefterim,
}: UsulViewProps) {
  const [subTab, setSubTab] = useState<UsulSubTab>(
    initialSourceId ? 'edille' : initialSubTab ?? 'karsilastirma',
  );
  const [selectedSourceId, setSelectedSourceId] = useState<string>(
    initialSourceId ?? USUL_SOURCES[0].id,
  );
  const [hukumGroup, setHukumGroup] = useState<'Teklîfî Hüküm' | 'Vaz’î Hüküm'>('Teklîfî Hüküm');

  useEffect(() => {
    if (!initialSourceId) return;
    if (USUL_SOURCES.some((s) => s.id === initialSourceId)) {
      setSubTab('edille');
      setSelectedSourceId(initialSourceId);
    }
  }, [initialSourceId]);

  useEffect(() => {
    if (!initialSubTab || initialSourceId) return;
    setSubTab(initialSubTab);
  }, [initialSubTab, initialSourceId]);

  const activeSource =
    USUL_SOURCES.find((s) => s.id === selectedSourceId) ?? USUL_SOURCES[0];

  const primarySources = USUL_SOURCES.filter((s) => s.tier === 'Edille-i Asliyye');
  const secondarySources = USUL_SOURCES.filter((s) => s.tier === 'Edille-i Fer’iyye');
  const visibleHukums = HUKUM_TAXONOMY.filter((h) => h.group === hukumGroup);

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-12">
      {/* Header + Library Architectural Frame */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#E3DDD1]">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-3">
              Fıkıh Usûlü Metodolojisi · Karşılaştırmalı Çerçeve, Çağdaş Analiz ve Edille-i Şer’iyye
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.1] headline-balance">
              Akademik Fıkıh Metodolojisi ve İstinbat Rehberi
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed max-w-xl">
              Klasik fıkıh kaynaklarını güncel meselelerle karşılaştırmalı inceleyin; tarihsel
              gelişim izleğini ve interaktif analiz şablonunu kullanarak kendi mukayeseli araştırma
              raporunuzu oluşturun.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Usûl ve metodoloji alt bölümü"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md w-fit max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'karsilastirma'}
              onClick={() => setSubTab('karsilastirma')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'karsilastirma'
                  ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Karşılaştırmalı Çerçeve
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'model'}
              onClick={() => setSubTab('model')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'model'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Çağdaş Analiz Modeli
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'rehber'}
              onClick={() => setSubTab('rehber')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'rehber'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Çalışma Rehberi
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'dijital'}
              onClick={() => setSubTab('dijital')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'dijital'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Dijital Fıkıh (5 Adım)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'edille'}
              onClick={() => setSubTab('edille')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'edille'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Edille-i Şer’iyye
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'sinama'}
              onClick={() => setSubTab('sinama')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'sinama'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Usûl Bilgi Sınama
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <EditorialImage
            src="/src/assets/images/archive_library_suleymaniye_1796286269465.jpg"
            alt="Klasik taş kemerli kütüphane salonu ve ahşap kitaplıklar"
            figureLabel="Fig. 2"
            caption="Klasik medrese kütüphanesi — usûl-i fıkıh ve furû külliyatı."
            aspectClass="aspect-[16/9]"
          />
        </div>
      </section>

      {subTab === 'karsilastirma' ? (
        <ComparativeResearchFramework
          initialTopicId={initialComparativeTopicId}
          onSelectUsulSource={(id) => {
            setSelectedSourceId(id);
            setSubTab('edille');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenKaide={onOpenKaide}
          onOpenMesele={onOpenMesele}
          onOpenSahabe={onOpenSahabe}
          onSaveOutlineToDefterim={onSaveOutlineToDefterim}
        />
      ) : subTab === 'model' ? (
        <ContemporaryFiqhFramework
          initialCaseId={initialCaseId}
          onSelectUsulSource={(id) => {
            setSelectedSourceId(id);
            setSubTab('edille');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenKaide={onOpenKaide}
          onOpenMesele={onOpenMesele}
          onSaveOutlineToDefterim={onSaveOutlineToDefterim}
        />
      ) : subTab === 'rehber' ? (
        <MethodologyStudyGuide onSaveOutlineToDefterim={onSaveOutlineToDefterim} />
      ) : subTab === 'dijital' ? (
        <DigitalFiqhMethodology
          onSelectUsulSource={(id) => {
            setSelectedSourceId(id);
            setSubTab('edille');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenKaide={onOpenKaide}
          onSaveOutlineToDefterim={onSaveOutlineToDefterim}
        />
      ) : subTab === 'sinama' ? (
        <UsulBilgiSinamaPanel
          onSelectUsulSource={(id) => {
            setSelectedSourceId(id);
            setSubTab('edille');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenKaide={onOpenKaide}
          onSaveNoteToDefterim={onSaveOutlineToDefterim}
        />
      ) : (
        <div className="space-y-16">
          {/* Interactive Edille Explorer */}
          <section>
        <div className="mb-6">
          <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
            01. Edille-i Şer’iyye İncelemesi
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            Sol dizinden bir delil seçerek tanımını, rükünlerini, klasik ve güncel tatbikatını
            görüntüleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Index Rail */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#78716C] pb-2 border-b border-[#E3DDD1] mb-2">
                Edille-i Asliyye (İttifak Edilenler)
              </p>
              <ul className="space-y-1">
                {primarySources.map((src) => {
                  const active = src.id === activeSource.id;
                  return (
                    <li key={src.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedSourceId(src.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-md transition-colors flex items-baseline justify-between gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#14532D] text-white'
                            : 'hover:bg-[#F1EDE4] text-[#1C1917]'
                        }`}
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              active ? 'text-white/80' : 'text-[#78716C]'
                            }`}
                          >
                            {src.order}
                          </span>
                          <span className="text-sm font-medium truncate">{src.name}</span>
                        </span>
                        <span
                          dir="rtl"
                          lang="ar"
                          className={`font-serif text-sm shrink-0 ${
                            active ? 'text-white/85' : 'text-[#78716C]'
                          }`}
                        >
                          {src.arabicName}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#78716C] pb-2 border-b border-[#E3DDD1] mb-2">
                Edille-i Fer’iyye (İhtilaflı / Tamamlayıcı Deliller)
              </p>
              <ul className="space-y-1">
                {secondarySources.map((src) => {
                  const active = src.id === activeSource.id;
                  return (
                    <li key={src.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedSourceId(src.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-md transition-colors flex items-baseline justify-between gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#14532D] text-white'
                            : 'hover:bg-[#F1EDE4] text-[#1C1917]'
                        }`}
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              active ? 'text-white/80' : 'text-[#78716C]'
                            }`}
                          >
                            {src.order}
                          </span>
                          <span className="text-sm font-medium truncate">{src.name}</span>
                        </span>
                        <span
                          dir="rtl"
                          lang="ar"
                          className={`font-serif text-sm shrink-0 ${
                            active ? 'text-white/85' : 'text-[#78716C]'
                          }`}
                        >
                          {src.arabicName}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Detail Reading Sheet */}
          <div className="lg:col-span-8 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-[#EFEAE0]">
              <div>
                <p className="text-xs text-[#57534E] mb-1.5">
                  <span className="font-mono text-[#14532D] mr-2 tabular-nums">
                    {activeSource.order}
                  </span>
                  {activeSource.tier}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  {activeSource.name}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span dir="rtl" lang="ar" className="font-serif text-2xl text-[#57534E]">
                  {activeSource.arabicName}
                </span>
                {USUL_SOURCES_IN_MODEL.has(activeSource.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSubTab('model');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#F5F8FC] border border-[#1E3A5F]/25 rounded-md hover:border-[#1E3A5F]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                    Çağdaş Modelde Tatbikini Gör
                  </button>
                )}
              </div>
            </div>

            <p className="mt-5 text-base font-medium text-[#1C1917] leading-relaxed">
              <GlossaryText text={activeSource.shortDefinition} />
            </p>

            <p className="mt-3 text-[15px] text-[#44403C] leading-[1.78]">
              <GlossaryText text={activeSource.detailedExplanation} />
            </p>

            {/* Structural Pillars */}
            <div className="mt-6 pt-6 border-t border-[#EFEAE0]">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917] mb-3">
                Temel Rükün ve Şartlar
              </h4>
              <ol className="space-y-2 text-sm text-[#292524]">
                {activeSource.pillars.map((pillar, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#78716C] tabular-nums">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">
                      <GlossaryText text={pillar} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Classical vs Contemporary Examples */}
            <div className="mt-6 pt-6 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-[#57534E] mb-2">Klasik Fıkıh Örneği</h4>
                <p className="text-sm text-[#292524] leading-relaxed">
                  <GlossaryText text={activeSource.classicalExample} />
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#57534E] mb-2">Çağdaş Uygulama Alanı</h4>
                <p className="text-sm text-[#292524] leading-relaxed">
                  <GlossaryText text={activeSource.contemporaryExample} />
                </p>
              </div>
            </div>

            {/* Madhhab Stances for Selected Source */}
            <div className="mt-6 pt-6 border-t border-[#EFEAE0]">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917] mb-4">
                Dört Mezhebin Bu Delile Yaklaşımı
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MADHHAB_IDS.map((mId) => {
                  const stance = activeSource.madhhabStance[mId];
                  return (
                    <div
                      key={mId}
                      className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <span className="font-semibold text-sm text-[#1C1917]">
                          {MADHHAB_META[mId].name}
                        </span>
                        <span className={`text-xs ${getAcceptanceTone(stance.level)}`}>
                          {stance.level}
                        </span>
                      </div>
                      <p className="text-xs text-[#44403C] leading-relaxed">
                        <GlossaryText text={stance.note} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Comparative Madhhab Methodology Matrix */}
      <section className="pt-4">
        <div className="mb-5">
          <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
            02. Mezheplerin Delil Metodolojisi Matrisi
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            Herhangi bir satıra tıklayarak yukarıdaki ayrıntılı incelemeye geçebilirsiniz.
          </p>
        </div>

        <div className="overflow-x-auto bg-white border border-[#E3DDD1] rounded-md">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#E3DDD1] bg-[#F1EDE4]/70 text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">Delil</th>
                <th className="py-3.5 px-4">Hanefî</th>
                <th className="py-3.5 px-4">Şâfiî</th>
                <th className="py-3.5 px-4">Mâlikî</th>
                <th className="py-3.5 px-4">Hanbelî</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0] text-sm">
              {USUL_SOURCES.map((src) => {
                const selected = src.id === activeSource.id;
                return (
                  <tr
                    key={src.id}
                    onClick={() => setSelectedSourceId(src.id)}
                    className={`cursor-pointer transition-colors ${
                      selected ? 'bg-[#14532D]/[0.05]' : 'hover:bg-[#F9F7F2]'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-xs text-[#78716C] mr-2 tabular-nums">
                        {src.order}
                      </span>
                      <span className="font-medium text-[#1C1917]">{src.name}</span>
                    </td>
                    {MADHHAB_IDS.map((mId) => (
                      <td
                        key={mId}
                        className={`py-3.5 px-4 text-xs ${getAcceptanceTone(
                          src.madhhabStance[mId].level,
                        )}`}
                      >
                        {src.madhhabStance[mId].level}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Şer'î Hüküm Tasnifi (Teklîfî & Vaz'î) */}
      <section className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E3DDD1]">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              03. Şer’î Hüküm Tasnifi
            </h2>
            <p className="text-sm text-[#57534E] mt-1">
              Mükellefin fiillerine ilişkin yükümlülük dereceleri ve hüküm şartları.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Hüküm grubu"
            className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start sm:self-auto"
          >
            {(['Teklîfî Hüküm', 'Vaz’î Hüküm'] as const).map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={hukumGroup === group}
                onClick={() => setHukumGroup(group)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  hukumGroup === group
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {group}ler
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#E3DDD1] border-b border-[#E3DDD1]">
          {visibleHukums.map((item) => (
            <div
              key={item.id}
              className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">{item.name}</h3>
                <span dir="rtl" lang="ar" className="block font-serif text-base text-[#78716C] mt-0.5">
                  {item.arabic}
                </span>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-[#292524] leading-relaxed font-medium">
                  <GlossaryText text={item.definition} />
                </p>
                <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
                  <span className="font-semibold text-[#14532D]">Usûlî İncelik: </span>
                  <GlossaryText text={item.hanefiNuance} />
                </p>
              </div>
              <div className="lg:col-span-4 text-sm text-[#44403C]">
                <span className="block text-xs font-semibold text-[#78716C] mb-1">
                  Klasik Örnekler
                </span>
                <p className="leading-relaxed">
                  <GlossaryText text={item.example} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice CTA to jump directly into Usûl Bilgi Sınama */}
      <section className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#14532D]">İnteraktif Pekiştirme</p>
          <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#1C1917]">
            Edille-i Şer’iyye ve Kıyas Bilginizi Sınayın
          </h3>
          <p className="mt-1 text-sm text-[#57534E] max-w-2xl">
            Aslî ve fer’î deliller, kıyas rükünleri, illet tespit yöntemleri ve mezhep usûlü
            üzerine rastgele sorularla öğrendiklerinizi test edin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubTab('sinama');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Usûl Bilgi Sınama’ya Geç</span>
        </button>
      </section>
        </div>
      )}
    </div>
  );
}
