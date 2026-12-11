import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Calculator,
  Search,
} from 'lucide-react';
import {
  ASHAB_FERAIZ_REFERENCE,
  TEREKE_TASFIYE_STEPS,
  type FeraizInput,
} from '../data/feraizEngine';
import {
  SIBLING_HACB_MATRIX,
  SIBLING_HEIR_GUIDES,
  SIBLING_SPECIAL_DISPUTES,
  type SiblingCategoryId,
} from '../data/kardesMirasDurumlari';
import { FIQH_MESELELER } from '../data/meseleler';
import type { FiqhMesele } from '../types/fiqh';
import {
  FeraizHesaplayiciModulu,
  type ExternalFeraizScenario,
} from './FeraizHesaplayiciModulu';
import { GlossaryText } from './GlossaryText';

export interface MirasHukukuViewProps {
  bookmarkedMeseleIds: string[];
  onToggleMeseleBookmark: (id: string) => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onOpenKaide?: (kaideId: string) => void;
  onSaveFeraizNote?: (title: string, citationRef: string, content: string) => void;
}

type MirasSubTab = 'hesaplayici' | 'kardesler' | 'usul-cetveli' | 'meseleler';

const QURANIC_SIX_FRACTIONS = [
  { frac: '1/2', arabic: 'النصف', holders: 'Koca (çocuksuz), Tek Kız, Tek Oğlun Kızı, Tek Öz/Baba Bir Kız Kardeş' },
  { frac: '1/4', arabic: 'الربع', holders: 'Koca (çocuklu), Eş/Zevce (çocuksuz)' },
  { frac: '1/8', arabic: 'الثمن', holders: 'Eş/Zevce (çocuk veya torun varsa)' },
  { frac: '2/3', arabic: 'الثلثان', holders: '2+ Kız, 2+ Oğlun Kızı, 2+ Öz veya Baba Bir Kız Kardeş' },
  { frac: '1/3', arabic: 'الثلث', holders: 'Anne (çocuksuz ve <2 kardeş), 2+ Anne Bir Kardeş (erkek–kadın 1:1 eşit)' },
  { frac: '1/6', arabic: 'السدس', holders: 'Baba, Anne, Dede, Nine, Tek Anne Bir Kardeş, Tekmile (Oğlun Kızı / Baba Bir Kız Kardeş)' },
];

const SIBLING_CATEGORY_FILTERS: { id: 'tumu' | SiblingCategoryId; label: string }[] = [
  { id: 'tumu', label: 'Tüm Kardeş Türleri (3 Grup)' },
  { id: 'oz-kardes', label: 'Öz Kardeşler (Şakîk)' },
  { id: 'baba-bir', label: 'Baba Bir Kardeşler (Li-Eb)' },
  { id: 'anne-bir', label: 'Anne Bir Kardeşler (Li-Ümm)' },
];

export function MirasHukukuView({
  bookmarkedMeseleIds,
  onToggleMeseleBookmark,
  onSelectMesele,
  onOpenMeseleInIstisare,
  onOpenKaide,
  onSaveFeraizNote,
}: MirasHukukuViewProps) {
  const [subTab, setSubTab] = useState<MirasSubTab>('hesaplayici');
  const [meseleQuery, setMeseleQuery] = useState('');
  const [siblingCategory, setSiblingCategory] = useState<'tumu' | SiblingCategoryId>('tumu');
  const [externalScenario, setExternalScenario] = useState<ExternalFeraizScenario | null>(null);

  const mirasMeseleler = useMemo(
    () => FIQH_MESELELER.filter((m) => m.domain === 'Miras Hukuku'),
    [],
  );

  const mirasById = useMemo(() => {
    const map = new Map<string, FiqhMesele>();
    for (const m of mirasMeseleler) map.set(m.id, m);
    return map;
  }, [mirasMeseleler]);

  const filteredMirasMeseleler = useMemo(() => {
    const q = meseleQuery.trim().toLocaleLowerCase('tr');
    if (!q) return mirasMeseleler;
    return mirasMeseleler.filter(
      (m) =>
        m.title.toLocaleLowerCase('tr').includes(q) ||
        m.summary.toLocaleLowerCase('tr').includes(q) ||
        m.code.toLocaleLowerCase('tr').includes(q) ||
        m.arabicTitle.includes(q),
    );
  }, [mirasMeseleler, meseleQuery]);

  const filteredSiblingGuides = useMemo(
    () =>
      siblingCategory === 'tumu'
        ? SIBLING_HEIR_GUIDES
        : SIBLING_HEIR_GUIDES.filter((g) => g.category === siblingCategory),
    [siblingCategory],
  );

  const handleTryInCalculator = (scenarioInput: FeraizInput) => {
    setExternalScenario({
      input: scenarioInput,
      mode: 'tafsili',
      token: Date.now(),
    });
    setSubTab('hesaplayici');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-10">
      {/* Editorial Header */}
      <section className="pb-8 border-b border-[#E3DDD1] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#57534E] mb-3">
              İlm-i Ferâiz ve Vesâyâ · Nisâ Sûresi 4/11–12 &amp; 176 · es-Sirâciyye &amp; er-Rahbiyye
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08] headline-balance">
              Miras Hukuku ve İlm-i Ferâiz
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed">
              İslam miras hukukunun Kur’ânî sabit paylarını (ashâbü’l-ferâiz), öz / baba bir / anne
              bir erkek ve kız kardeş durumlarını, hacb kurallarını, Müştereke, Ekderiyye, avl ve
              redd hesaplamalarını Hanefî ve Cumhur metodolojisiyle etkileşimli olarak inceleyin.
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0">
            <p dir="rtl" lang="ar" className="font-serif text-3xl text-[#57534E]">
              علم الفرائض والمواريث
            </p>
            <p className="mt-2 text-xs text-[#57534E] tabular-nums">
              {mirasMeseleler.length} Mukayeseli Mesele · 6 Kur’ânî Farz Payı · 3 Kardeş Grubu
            </p>
          </div>
        </div>

        {/* Workspace Mode Tabs */}
        <div
          role="tablist"
          aria-label="Miras hukuku bölümleri"
          className="flex items-center gap-2 overflow-x-auto pt-2"
        >
          {(
            [
              { id: 'hesaplayici', label: '01. Ferâiz Pay Hesaplayıcı' },
              { id: 'kardesler', label: '02. Erkek ve Kız Kardeşlerin Durumları' },
              { id: 'usul-cetveli', label: '03. Ashâbü’l-Ferâiz ve Hacb Cetveli' },
              {
                id: 'meseleler',
                label: `04. Mukayeseli Miras Meseleleri (${mirasMeseleler.length})`,
              },
            ] as { id: MirasSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: MODULAR FERAIZ CALCULATOR */}
      {subTab === 'hesaplayici' && (
        <FeraizHesaplayiciModulu
          externalScenario={externalScenario}
          mirasMeseleCount={mirasMeseleler.length}
          onOpenMeselelerTab={() => setSubTab('meseleler')}
          onOpenKardeslerTab={() => setSubTab('kardesler')}
          onSaveFeraizNote={onSaveFeraizNote}
        />
      )}

      {/* TAB 2: COMPREHENSIVE BROTHER & SISTER INHERITANCE GUIDE */}
      {subTab === 'kardesler' && (
        <section className="space-y-12">
          {/* Header + Category Filter */}
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-[#14532D]">
                  Ahvâlü’l-İhve ve’l-Ehavât · Nisâ 4/11–12 &amp; 4/176 · Kelâle Hükümleri
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Mirasta Erkek Kardeş ve Kız Kardeşlerin Tüm Durumları
                </h2>
                <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                  İslam miras hukukunda kardeşler üç ayrı hukukî kategoriye ayrılır:{' '}
                  <strong className="text-[#1C1917]">Öz Kardeşler (Şakîk)</strong>,{' '}
                  <strong className="text-[#1C1917]">Baba Bir Kardeşler (Li-Eb)</strong> ve{' '}
                  <strong className="text-[#1C1917]">Anne Bir Kardeşler (Li-Ümm)</strong>. Her
                  durumun altındaki düğmeyle senaryoyu doğrudan Ferâiz Hesaplayıcı’da
                  canlandırabilirsiniz.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {SIBLING_CATEGORY_FILTERS.map((cat) => {
                  const active = siblingCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSiblingCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5 Detailed Sibling Heir Guides */}
          <div className="space-y-8">
            {filteredSiblingGuides.map((guide) => (
              <article
                key={guide.id}
                className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                      <span className="font-medium text-[#14532D]">{guide.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.genderLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{guide.statesCountLabel}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                      {guide.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#1E3A5F]">{guide.legalRole}</p>
                    <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed">
                      <GlossaryText text={guide.summary} />
                    </p>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-serif text-2xl text-[#78716C] shrink-0"
                  >
                    {guide.arabicTitle}
                  </p>
                </div>

                {/* Individual States List */}
                <div className="divide-y divide-[#EFEAE0]">
                  {guide.states.map((st) => (
                    <div
                      key={st.step}
                      className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                    >
                      <div className="lg:col-span-3 space-y-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                            {st.step}.
                          </span>
                          <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                            {st.shareLabel}
                          </span>
                        </div>
                        <p className="font-serif text-base font-semibold text-[#1C1917] leading-snug">
                          {st.title}
                        </p>
                      </div>

                      <div className="lg:col-span-7 space-y-1.5">
                        <p className="text-sm text-[#44403C] leading-relaxed">
                          <GlossaryText text={st.condition} />
                        </p>
                        <p className="font-serif italic text-xs text-[#78716C]">
                          Dayanak: {st.evidence}
                        </p>
                      </div>

                      <div className="lg:col-span-2 flex lg:justify-end">
                        {st.tryInput && (
                          <button
                            type="button"
                            onClick={() => handleTryInCalculator(st.tryInput!)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14532D] bg-[#FAF8F3] border border-[#14532D]/35 hover:bg-[#14532D] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Hesaplayıcıda Dene</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hacb Footer Line */}
                <div className="pt-4 border-t border-[#EFEAE0] text-xs text-[#57534E] leading-relaxed">
                  <span className="font-semibold text-[#9A3412]">Hacb (Düşme) Kuralı: </span>
                  {guide.blockedBySummary}
                </div>
              </article>
            ))}
          </div>

          {/* Kardeşlerde Hacb (Engelleme) Matrisi */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-4">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                Kim Kimi Hacbeder? · Karşılaştırmalı Engelleme Cetveli
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Erkek ve Kız Kardeşlerde Hacb Matrisi
              </h3>
            </div>

            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="border-b border-[#D6CEBE] bg-[#FAF8F3] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4">Mevcut Vâris (Hâcib)</th>
                    <th className="py-3 px-3">Öz Erkek</th>
                    <th className="py-3 px-3">Öz Kız</th>
                    <th className="py-3 px-3">Baba Bir Erkek</th>
                    <th className="py-3 px-3">Baba Bir Kız</th>
                    <th className="py-3 px-3">Anne Bir (E/K)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs">
                  {SIBLING_HACB_MATRIX.map((row) => (
                    <tr key={row.blocker} className="align-top">
                      <td className="py-3.5 px-4">
                        <span className="font-serif text-sm font-semibold text-[#1C1917] block">
                          {row.blocker}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#78716C] leading-snug">
                          {row.note}
                        </span>
                      </td>
                      {[
                        row.fullBrother,
                        row.fullSister,
                        row.paternalBrother,
                        row.paternalSister,
                        row.maternalSibling,
                      ].map((cell, i) => {
                        const isBlocked = cell.startsWith('Düşer') || cell.includes('Düşer');
                        const isSplit = cell.includes('Hanefî:');
                        return (
                          <td
                            key={i}
                            className={`py-3.5 px-3 font-medium leading-snug ${
                              isSplit
                                ? 'text-[#1E3A5F]'
                                : isBlocked
                                  ? 'text-[#9A3412]'
                                  : 'text-[#14532D]'
                            }`}
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4 Famous Classical Sibling Disputes & Interactive Simulation */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-5">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                İlm-i Ferâiz’de Kardeşlerle İlgili Özel Meseleler ve Mezhep Farkları
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Dört Meşhur Kardeşler Meselesi (Canlı Simülasyonlu)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SIBLING_SPECIAL_DISPUTES.map((d) => {
                const linkedMesele = d.linkedMeseleId ? mirasById.get(d.linkedMeseleId) : undefined;
                return (
                  <article
                    key={d.id}
                    className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                          {d.code}
                        </span>
                        <span dir="rtl" lang="ar" className="font-serif text-base text-[#78716C]">
                          {d.arabicTitle}
                        </span>
                      </div>
                      <h4 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                        {d.title}
                      </h4>
                      <p className="text-xs font-medium text-[#57534E] bg-[#FAF8F3] border border-[#EFEAE0] rounded px-3 py-2">
                        Vârisler: {d.heirsSummary}
                      </p>

                      <div className="space-y-2.5 text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                        <p>
                          <strong className="text-[#14532D]">Hanefî Usûlü: </strong>
                          <GlossaryText text={d.hanefiRule} />
                        </p>
                        <p>
                          <strong className="text-[#1E3A5F]">Cumhur Usûlü: </strong>
                          <GlossaryText text={d.cumhurRule} />
                        </p>
                      </div>
                      <p className="font-serif italic text-[11.5px] text-[#78716C]">
                        Kaynak: {d.classicalSource}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTryInCalculator(d.tryHanefiInput)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#14532D] bg-[#FAF8F3] border border-[#14532D]/35 hover:bg-[#14532D] hover:text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hanefî’de Dene</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTryInCalculator(d.tryCumhurInput)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#FAF8F3] border border-[#1E3A5F]/35 hover:bg-[#1E3A5F] hover:text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Cumhur’da Dene</span>
                        </button>
                      </div>

                      {linkedMesele && (
                        <button
                          type="button"
                          onClick={() => onSelectMesele(linkedMesele)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          <span>Mesele Detayı</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: ASHABU'L-FERAIZ, TEREKE TASFIYE & HACB REFERENCE */}
      {subTab === 'usul-cetveli' && (
        <section className="space-y-12">
          {/* 1. Tereke Tasfiye Sırası */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                Tereke Üzerindeki Hakların Öncelik Sırası
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Tereke Tasfiyesinde Dört Aşama
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {TEREKE_TASFIYE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-5 bg-white border border-[#E3DDD1] rounded-md space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                    Aşama {item.step}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    <GlossaryText text={item.detail} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Six Quranic Fixed Fractions */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-4">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                el-Furûdu’l-Mukaddere · Nisâ 4/11–12 &amp; 176
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Kur’ân-ı Kerîm’de Belirlenen Altı Farz Payı
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {QURANIC_SIX_FRACTIONS.map((item) => (
                <div
                  key={item.frac}
                  className="p-5 bg-white border border-[#E3DDD1] rounded-md space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-semibold text-[#14532D] tabular-nums">
                      {item.frac}
                    </span>
                    <span dir="rtl" lang="ar" className="font-serif text-xl text-[#57534E]">
                      {item.arabic}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                    {item.holders}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Ashâbü'l-Ferâiz Master Table */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#57534E]">
                  Şartlar ve Şer’î Deliller Tablosu
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Ashâbü’l-Ferâiz ve Kardeşler Referans Cetveli
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSubTab('kardesler')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Kardeşlerin Tüm Hâllerini Ayrıntılı İncele</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D6CEBE] bg-[#FAF8F3] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4">Vâris</th>
                    <th className="py-3 px-4 whitespace-nowrap">Sabit Pay / Konum</th>
                    <th className="py-3 px-4">Hüküm ve Hacb Şartları</th>
                    <th className="py-3 px-4 whitespace-nowrap">Dayanak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-sm">
                  {ASHAB_FERAIZ_REFERENCE.map((row) => (
                    <tr key={row.heir} className="align-top">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-serif font-semibold text-[#1C1917] block">
                          {row.heir}
                        </span>
                        <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C]">
                          {row.arabic}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#14532D] whitespace-nowrap tabular-nums">
                        {row.shares}
                      </td>
                      <td className="py-3.5 px-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.conditions} />
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#1E3A5F] whitespace-nowrap">
                        {row.evidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Miras Engelleri & Hacb Principles */}
          <div className="pt-8 border-t border-[#E3DDD1] grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-[#E3DDD1] rounded-md space-y-3">
              <p className="text-xs font-semibold text-[#9A3412]">Mevâniü’l-İrs</p>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Mirasçılığa Engel Hâller
              </h3>
              <ul className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
                <li>
                  <strong className="text-[#1C1917]">1. Murisi Öldürme (Katl):</strong> “Katil
                  mirasçı olamaz” hadisi ve Mecelle md. 99 uyarınca murisini haksız öldüren kimse
                  mirastan mahrum olur (hata ile öldürmede Mâlikî mezhebi diğerlerinden ayrılır).
                </li>
                <li>
                  <strong className="text-[#1C1917]">2. Din Ayrılığı (İhtilâfü’d-Dîn):</strong>{' '}
                  Müslüman ile gayrimüslim arasında kanunî mirasçılık işlemez; ancak terekenin 1/3’ü
                  sınırında vasiyet ve hayatta hibe caizdir.
                </li>
              </ul>
              {onOpenKaide && (
                <button
                  type="button"
                  onClick={() => onOpenKaide('kaide-99')}
                  className="pt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
                >
                  <span>Mecelle Madde 99 (İsticâl Kaidesi) Analizine Git</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="p-6 bg-white border border-[#E3DDD1] rounded-md space-y-3">
              <p className="text-xs font-semibold text-[#1E3A5F]">Kavâidü’l-Hacb</p>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Hacb-ı Noksan ve Hacb-ı Hırmân
              </h3>
              <ul className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
                <li>
                  <strong className="text-[#1C1917]">Hacb-ı Noksan (Pay Azalması):</strong> Bir
                  vârisin payının başka bir vâris sebebiyle yüksek hisseden düşük hisseye inmesidir
                  (örneğin kocanın çocuk sebebiyle 1/2’den 1/4’e, annenin 2+ kardeş sebebiyle
                  1/3’ten 1/6’ya düşmesi).
                </li>
                <li>
                  <strong className="text-[#1C1917]">Hacb-ı Hırmân (Tam Düşme):</strong> Daha yakın
                  bir vârisin varlığı sebebiyle uzak vârisin mirastan tamamen düşmesidir. Ancak altı
                  kişi (anne, baba, oğul, kız, koca, zevce) hiçbir zaman hacb-ı hırmâna uğramaz.
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: COMPARATIVE MIRAS HUKUKU MESELELER */}
      {subTab === 'meseleler' && (
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Mukayeseli Miras Hukuku Meseleleri
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Dört mezhebin ferâiz ve vasiyet alanındaki temel ihtilaf noktaları, nass delilleri
                ve çağdaş uygulamaları.
              </p>
            </div>

            <div className="relative w-full sm:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={meseleQuery}
                onChange={(e) => setMeseleQuery(e.target.value)}
                placeholder="Miras meselesi ara (örn. kardeş, dede, avl)..."
                aria-label="Miras meseleleri içinde ara"
                className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>

          {filteredMirasMeseleler.length === 0 ? (
            <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md">
              <p className="font-serif text-xl text-[#1C1917]">Eşleşen miras meselesi bulunamadı</p>
              <button
                type="button"
                onClick={() => setMeseleQuery('')}
                className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
              >
                Tüm {mirasMeseleler.length} Meseleyi Göster
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredMirasMeseleler.map((m) => {
                const isSaved = bookmarkedMeseleIds.includes(m.id);
                return (
                  <article
                    key={m.id}
                    className="bg-white border border-[#E3DDD1] hover:border-[#14532D]/50 rounded-md p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                            {m.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{m.consensusStatus}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{m.readMinutes} dk</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleMeseleBookmark(m.id)}
                          aria-label={isSaved ? 'Defterden kaldır' : 'Deftere kaydet'}
                          className={`p-1.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                            isSaved
                              ? 'text-[#14532D] bg-[#F1EDE4]'
                              : 'text-[#78716C] hover:text-[#14532D] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Bookmark className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                        {m.title}
                      </h3>

                      <p dir="rtl" lang="ar" className="font-serif text-base text-[#78716C] text-left">
                        {m.arabicTitle}
                      </p>

                      <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                        {m.summary}
                      </p>

                      <div className="pt-2 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11.5px]">
                        <div>
                          <span className="font-semibold text-[#14532D]">Hanefî: </span>
                          <span className="text-[#44403C] line-clamp-2">
                            {m.opinions.hanefi.rulingSummary}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#1E3A5F]">Şâfiî / Mâlikî: </span>
                          <span className="text-[#44403C] line-clamp-2">
                            {m.opinions.safii.rulingSummary}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectMesele(m)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:text-[#0F3F22] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Detaylı İncele</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenMeseleInIstisare(m)}
                        className="px-2.5 py-1 text-xs font-medium text-[#1E3A5F] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        İstişare Modu
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
