import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, ListTree, Plus, Search, Trash2, X } from 'lucide-react';
import { CLASSICAL_WORKS } from '../data/libraryAndGlossary';
import { getWorkFihrist } from '../data/libraryFihrist';
import { LIBRARY_DB_TABLES, LIBRARY_TOPICS } from '../data/librarySchema';
import {
  SOURCE_CATEGORIES,
  SOURCE_CATEGORY_META,
  resolveSourceCategory,
} from '../data/primarySourcesCatalog';
import { SCHOLARLY_GLOSSARY } from '../data/scholarlyTerms';
import type { ClassicalWork, LibraryEra, LibraryTopic, SourceCategory } from '../types/fiqh';
import { FiqhDistributionChart } from './FiqhDistributionChart';
import { LibraryFihristTab, WorkFihristModal } from './FihristExplorer';
import { HijriGregorianConverter } from './HijriGregorianConverter';
import { LibrarySchemaView } from './LibrarySchemaView';
import { TerimlerSozlugu } from './TerimlerSozlugu';

export type KaynaklarSubTab = 'kutuphane' | 'tarih' | 'fihrist' | 'sema' | 'sozluk';

interface KaynaklarViewProps {
  initialSubTab?: KaynaklarSubTab | null;
  initialTermId?: string | null;
}

const CUSTOM_WORKS_STORAGE_KEY = 'mizan_custom_library_works_v1';

const ERA_FILTERS: ('Tümü' | LibraryEra)[] = ['Tümü', 'Klasik', 'Modern'];

const MADHHAB_FILTERS: ('Tümü' | ClassicalWork['madhhab'])[] = [
  'Tümü',
  'Kur’ân / Tefsir',
  'Hadis / Sünnet',
  'Hanefî',
  'Şâfiî',
  'Mâlikî',
  'Hanbelî',
  'Usûl / Müşterek',
  'Osmanlı Kanunlaştırma',
  'Mukayeseli / Çağdaş',
];

const GENRE_OPTIONS: ClassicalWork['genre'][] = [
  'Mushaf / Ahkâm Tefsiri',
  'Hadis Külliyatı / Sünen',
  'Fıkıh Usûlü',
  'Fıkıh Metni',
  'Şerh / Mebsût',
  'Hâşiye',
  'Kanunname',
  'Modern Külliyat',
  'Monografi / İnceleme',
];

const LANGUAGE_OPTIONS: ClassicalWork['language'][] = [
  'Arapça',
  'Türkçe',
  'Osmanlıca / Türkçe',
];

function formatWorkDate(work: ClassicalWork): string {
  if (work.deathHijri && work.deathMiladi) {
    return `ö. ${work.deathHijri}/${work.deathMiladi}`;
  }
  if (work.deathMiladi) {
    return `ö. ${work.deathMiladi}`;
  }
  if (work.publicationYear) {
    return `İlk neşir: ${work.publicationYear}`;
  }
  return work.centuryHijri;
}

const SHAMELA_CATEGORY_FALLBACK: Record<ClassicalWork['madhhab'], string> = {
  'Kur’ân / Tefsir': 'https://shamela.ws/category/1',
  'Hadis / Sünnet': 'https://shamela.ws/category/2',
  Hanefî: 'https://shamela.ws/category/14',
  Mâlikî: 'https://shamela.ws/category/15',
  Şâfiî: 'https://shamela.ws/category/16',
  Hanbelî: 'https://shamela.ws/category/17',
  'Usûl / Müşterek': 'https://shamela.ws/category/11',
  'Osmanlı Kanunlaştırma': 'https://shamela.ws/category/12',
  'Mukayeseli / Çağdaş': 'https://shamela.ws/category/18',
};

function toSafeHttpUrl(candidate?: string): string | null {
  const trimmed = candidate?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Invalid URL
  }
  return null;
}

function resolvePrimaryWorkUrl(work: ClassicalWork): { url: string; label: string } {
  const safeWeb = toSafeHttpUrl(work.webUrl);
  const safeShamela = toSafeHttpUrl(work.shamelaUrl);

  if (work.language !== 'Arapça' && safeWeb) {
    return { url: safeWeb, label: work.webLabel ?? 'Türkçe Web Sayfası' };
  }
  if (safeShamela) {
    return { url: safeShamela, label: work.shamelaLabel ?? 'Shamela.ws Sayfasında Oku' };
  }
  if (safeWeb) {
    return { url: safeWeb, label: work.webLabel ?? 'Türkçe Web Sayfası' };
  }
  return {
    url: SHAMELA_CATEGORY_FALLBACK[work.madhhab] ?? 'https://shamela.ws',
    label: work.shamelaLabel ?? 'Shamela.ws Sayfasında Oku',
  };
}

function resolveWorkLinks(work: ClassicalWork): { url: string; label: string }[] {
  const links: { url: string; label: string }[] = [];
  const safeWeb = toSafeHttpUrl(work.webUrl);
  const safeShamela = toSafeHttpUrl(work.shamelaUrl);

  if (work.language !== 'Arapça') {
    if (safeWeb) links.push({ url: safeWeb, label: work.webLabel ?? 'Türkçe Web Kaynağı' });
    if (safeShamela) links.push({ url: safeShamela, label: work.shamelaLabel ?? 'Shamela.ws' });
  } else {
    if (safeShamela) {
      links.push({ url: safeShamela, label: work.shamelaLabel ?? 'Shamela.ws Sayfasında Oku' });
    }
    if (safeWeb) links.push({ url: safeWeb, label: work.webLabel ?? 'TDV İslâm Ansiklopedisi' });
  }

  if (links.length === 0) {
    links.push(resolvePrimaryWorkUrl(work));
  }
  return links;
}

function loadCustomWorks(): ClassicalWork[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_WORKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function KaynaklarView({
  initialSubTab = null,
  initialTermId = null,
}: KaynaklarViewProps) {
  const [subTab, setSubTab] = useState<KaynaklarSubTab>(initialSubTab ?? 'kutuphane');

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);
  const [customWorks, setCustomWorks] = useState<ClassicalWork[]>(loadCustomWorks);
  const [sourceCategoryFilter, setSourceCategoryFilter] = useState<'Tümü' | SourceCategory>('Tümü');
  const [eraFilter, setEraFilter] = useState<'Tümü' | LibraryEra>('Tümü');
  const [topicFilter, setTopicFilter] = useState<'Tümü' | LibraryTopic>('Tümü');
  const [madhhabFilter, setMadhhabFilter] = useState<'Tümü' | ClassicalWork['madhhab']>('Tümü');
  const [libraryQuery, setLibraryQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeFihristWork, setActiveFihristWork] = useState<ClassicalWork | null>(null);

  // Add Work Form State
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newSourceCategory, setNewSourceCategory] = useState<SourceCategory>(
    'Fürû-i Fıkıh & Mezhepler',
  );
  const [newEra, setNewEra] = useState<LibraryEra>('Modern');
  const [newLanguage, setNewLanguage] = useState<ClassicalWork['language']>('Türkçe');
  const [newMadhhab, setNewMadhhab] = useState<ClassicalWork['madhhab']>('Mukayeseli / Çağdaş');
  const [newGenre, setNewGenre] = useState<ClassicalWork['genre']>('Monografi / İnceleme');
  const [newYear, setNewYear] = useState('');
  const [newVolumes, setNewVolumes] = useState('1 cilt');
  const [newTopics, setNewTopics] = useState<LibraryTopic[]>(['Muamelat & İslam İktisadı']);
  const [newCommentaryOf, setNewCommentaryOf] = useState('');
  const [newSignificance, setNewSignificance] = useState('');
  const [newMethodology, setNewMethodology] = useState('');
  const [newIsnad, setNewIsnad] = useState('');
  const [newShamelaUrl, setNewShamelaUrl] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_WORKS_STORAGE_KEY, JSON.stringify(customWorks));
    } catch {
      // Ignore storage quota errors
    }
  }, [customWorks]);

  const allWorks = useMemo(() => [...customWorks, ...CLASSICAL_WORKS], [customWorks]);
  const customWorkIds = useMemo(() => new Set(customWorks.map((w) => w.id)), [customWorks]);

  const sourceCategoryCounts = useMemo(() => {
    const counts: Record<'Tümü' | SourceCategory, number> = {
      Tümü: allWorks.length,
      'Kur’ân & Ahkâm Tefsiri': 0,
      'Temel Hadis Kaynakları': 0,
      'Fıkıh Usûlü Eserleri': 0,
      'Fürû-i Fıkıh & Mezhepler': 0,
      'Kavâid & Çağdaş Araştırmalar': 0,
    };
    for (const w of allWorks) {
      counts[resolveSourceCategory(w)] += 1;
    }
    return counts;
  }, [allWorks]);

  const eraCounts = useMemo(() => {
    const klasik = allWorks.filter((w) => w.era === 'Klasik').length;
    const modern = allWorks.filter((w) => w.era === 'Modern').length;
    return { Tümü: allWorks.length, Klasik: klasik, Modern: modern };
  }, [allWorks]);

  const topicAndSearchWorks = useMemo(() => {
    const q = libraryQuery.trim().toLocaleLowerCase('tr');
    return allWorks.filter((w) => {
      if (sourceCategoryFilter !== 'Tümü' && resolveSourceCategory(w) !== sourceCategoryFilter) {
        return false;
      }
      if (topicFilter !== 'Tümü' && !w.topics.includes(topicFilter)) return false;
      if (!q) return true;
      const fihrist = getWorkFihrist(w);
      return (
        w.title.toLocaleLowerCase('tr').includes(q) ||
        w.author.toLocaleLowerCase('tr').includes(q) ||
        w.accession.toLocaleLowerCase('tr').includes(q) ||
        w.madhhab.toLocaleLowerCase('tr').includes(q) ||
        resolveSourceCategory(w).toLocaleLowerCase('tr').includes(q) ||
        (w.subCategory?.toLocaleLowerCase('tr').includes(q) ?? false) ||
        w.significance.toLocaleLowerCase('tr').includes(q) ||
        w.methodology.toLocaleLowerCase('tr').includes(q) ||
        w.topics.some((t) => t.toLocaleLowerCase('tr').includes(q)) ||
        (w.commentaryOf?.toLocaleLowerCase('tr').includes(q) ?? false) ||
        fihrist.chapters.some(
          (ch) =>
            ch.titleTr.toLocaleLowerCase('tr').includes(q) ||
            ch.arabicTitle.toLocaleLowerCase('tr').includes(q) ||
            ch.subtopics.some((s) => s.toLocaleLowerCase('tr').includes(q)),
        )
      );
    });
  }, [allWorks, sourceCategoryFilter, topicFilter, libraryQuery]);

  const filteredWorks = useMemo(() => {
    return topicAndSearchWorks.filter((w) => {
      if (eraFilter !== 'Tümü' && w.era !== eraFilter) return false;
      if (madhhabFilter !== 'Tümü' && w.madhhab !== madhhabFilter) return false;
      return true;
    });
  }, [topicAndSearchWorks, eraFilter, madhhabFilter]);

  const hasActiveLibraryFilter =
    sourceCategoryFilter !== 'Tümü' ||
    eraFilter !== 'Tümü' ||
    topicFilter !== 'Tümü' ||
    madhhabFilter !== 'Tümü' ||
    libraryQuery.trim() !== '';

  const handleCopyIsnad = async (work: ClassicalWork) => {
    try {
      await navigator.clipboard.writeText(work.isnadCitation);
      setCopiedId(work.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleToggleFormTopic = (topic: LibraryTopic) => {
    setNewTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  };

  const handleResetFilters = () => {
    setSourceCategoryFilter('Tümü');
    setEraFilter('Tümü');
    setTopicFilter('Tümü');
    setMadhhabFilter('Tümü');
    setLibraryQuery('');
  };

  const handleAddWork = (e: FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    const author = newAuthor.trim();
    const significance = newSignificance.trim();

    if (!title || !author || !significance) {
      setFormError('Lütfen eser adı, müellif ve eser açıklaması alanlarını doldurun.');
      return;
    }
    if (newTopics.length === 0) {
      setFormError('Lütfen en az bir konu başlığı seçin.');
      return;
    }

    const parsedYear = Number.parseInt(newYear.trim(), 10);
    const validYear = Number.isFinite(parsedYear) && parsedYear > 0 ? parsedYear : undefined;
    const nextCodeNum = CLASSICAL_WORKS.length + customWorks.length + 1;
    const accession = `KAY-${String(nextCodeNum).padStart(2, '0')}`;

    const trimmedShamela = newShamelaUrl.trim();
    let validatedShamelaUrl: string | undefined;
    if (trimmedShamela) {
      try {
        const parsedUrl = new URL(trimmedShamela);
        if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
          setFormError('Shamela.ws bağlantısı https:// ile başlamalıdır.');
          return;
        }
        validatedShamelaUrl = parsedUrl.toString();
      } catch {
        setFormError('Geçerli bir Shamela.ws bağlantısı girin (örn. https://shamela.ws/book/...).');
        return;
      }
    }

    const created: ClassicalWork = {
      id: `custom-work-${Date.now()}`,
      accession,
      title,
      author,
      era: newEra,
      ...(newEra === 'Klasik'
        ? { deathMiladi: validYear }
        : { publicationYear: validYear }),
      centuryHijri: newEra === 'Klasik' ? 'Klasik Dönem' : 'Çağdaş Dönem',
      language: newLanguage,
      sourceCategory: newSourceCategory,
      madhhab: newMadhhab,
      genre: newGenre,
      topics: newTopics,
      ...(newCommentaryOf.trim() ? { commentaryOf: newCommentaryOf.trim() } : {}),
      volumes: newVolumes.trim() || '1 cilt',
      significance,
      methodology:
        newMethodology.trim() ||
        'Araştırmacı tarafından dijital kütüphane envanterine eklenen kaynak kaydı.',
      isnadCitation:
        newIsnad.trim() ||
        `${author}. ${title}. ${validYear ? `${validYear}.` : 'Tarihsiz.'}`,
      ...(newLanguage === 'Arapça'
        ? {
            shamelaUrl: validatedShamelaUrl ?? SHAMELA_CATEGORY_FALLBACK[newMadhhab],
            ...(!validatedShamelaUrl ? { shamelaLabel: `Shamela.ws ${newMadhhab} Bölümü` } : {}),
          }
        : validatedShamelaUrl
          ? {
              webUrl: validatedShamelaUrl,
              webLabel: 'Türkçe Kaynak Sayfası',
            }
          : {
              webUrl: `https://islamansiklopedisi.org.tr/arama/?q=${encodeURIComponent(title)}`,
              webLabel: 'TDV İslâm Ansiklopedisi’nde Ara',
            }),
    };

    setCustomWorks((prev) => [created, ...prev]);
    setNewTitle('');
    setNewAuthor('');
    setNewYear('');
    setNewVolumes('1 cilt');
    setNewCommentaryOf('');
    setNewSignificance('');
    setNewMethodology('');
    setNewIsnad('');
    setNewShamelaUrl('');
    setFormError('');
    setShowAddForm(false);
  };

  const handleDeleteCustomWork = (id: string) => {
    setCustomWorks((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-10">
      {/* Header & Workspace Sub-Navigation */}
      <section className="pb-8 border-b border-[#E3DDD1] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#57534E] mb-3">
            Fıkıh Literatürü, İlişkisel Şema ve Terminoloji · Klasik &amp; Modern Envanter
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.1] headline-balance">
            Dijital Fıkıh Kütüphanesi ve Veritabanı Şeması
          </h1>
          <p className="mt-3 text-base text-[#44403C] leading-relaxed max-w-2xl">
            Kur’ân ve ahkâm tefsirlerinden Kütüb-i Sitte hadis külliyatına, klasik fıkıh usûlü ve
            fürû eserlerinden 10 tablolu ilişkisel veritabanı şemasına kadar bütüncül araştırma
            kütüphanesi.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Kaynaklar alt bölümü"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0 overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'kutuphane'}
            onClick={() => setSubTab('kutuphane')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kutuphane'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Dijital Kütüphane ({allWorks.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'tarih'}
            onClick={() => setSubTab('tarih')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'tarih'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Hicrî–Miladî Dönüştürücü
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'fihrist'}
            onClick={() => setSubTab('fihrist')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'fihrist'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Türkçe Fihristler ({allWorks.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sema'}
            onClick={() => setSubTab('sema')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'sema'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Veritabanı Şeması ({LIBRARY_DB_TABLES.length} Tablo)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sozluk'}
            onClick={() => setSubTab('sozluk')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'sozluk'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Terimler Sözlüğü ({SCHOLARLY_GLOSSARY.length})
          </button>
        </div>
      </section>

      {subTab === 'tarih' ? (
        <HijriGregorianConverter
          works={allWorks}
          onOpenLibraryWithQuery={(authorQuery) => {
            setLibraryQuery(authorQuery);
            setSourceCategoryFilter('Tümü');
            setEraFilter('Tümü');
            setMadhhabFilter('Tümü');
            setTopicFilter('Tümü');
            setSubTab('kutuphane');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : subTab === 'sema' ? (
        <LibrarySchemaView
          works={allWorks}
          onOpenCategoryInLibrary={(category) => {
            setSourceCategoryFilter(category);
            setEraFilter('Tümü');
            setTopicFilter('Tümü');
            setMadhhabFilter('Tümü');
            setLibraryQuery('');
            setSubTab('kutuphane');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : subTab === 'fihrist' ? (
        <LibraryFihristTab works={allWorks} />
      ) : subTab === 'kutuphane' ? (
        <section className="space-y-6">
          {/* 5-Tier Foundational Source Taxonomy Strip */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
              <div>
                <span className="block text-[11px] font-mono text-[#14532D]">
                  BEŞ KATMANLI TEMEL KAYNAK TASNİFİ
                </span>
                <h2 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                  Kur’ân, Hadis, Fıkıh Usûlü ve Fürû Kaynak Katmanları
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSubTab('sema')}
                className="text-xs font-medium text-[#14532D] hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
              >
                Veritabanı Şemasını ve SQL Sorgularını İncele →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
              <button
                type="button"
                onClick={() => setSourceCategoryFilter('Tümü')}
                aria-pressed={sourceCategoryFilter === 'Tümü'}
                className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                  sourceCategoryFilter === 'Tümü'
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF8F3] text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] ${
                      sourceCategoryFilter === 'Tümü' ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                    }`}
                  >
                    TÜM KATMANLAR
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {sourceCategoryCounts['Tümü']}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug">Bütün Envanter</p>
              </button>

              {SOURCE_CATEGORY_META.map((meta) => {
                const active = sourceCategoryFilter === meta.id;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    onClick={() => setSourceCategoryFilter(active ? 'Tümü' : meta.id)}
                    aria-pressed={active}
                    className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF8F3] text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] ${
                          active ? 'text-[#DCFCE7]' : 'text-[#78716C]'
                        }`}
                      >
                        KATMAN {meta.order}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {sourceCategoryCounts[meta.id]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold leading-snug">{meta.shortLabel}</p>
                    <p
                      className={`mt-0.5 text-[10px] truncate ${
                        active ? 'text-[#DCFCE7]/90' : 'text-[#78716C]'
                      }`}
                    >
                      {meta.authorityRank}
                    </p>
                  </button>
                );
              })}
            </div>

            {sourceCategoryFilter !== 'Tümü' && (() => {
              const activeMeta = SOURCE_CATEGORY_META.find((m) => m.id === sourceCategoryFilter);
              if (!activeMeta) return null;
              return (
                <p className="text-xs text-[#44403C] leading-relaxed pt-1">
                  <span className="font-semibold text-[#14532D]">
                    {activeMeta.id} ({activeMeta.arabicTitle}) ·{' '}
                  </span>
                  {activeMeta.description}
                </p>
              );
            })()}
          </div>

          {/* Interactive D3.js Distribution Chart by Century & Era */}
          <FiqhDistributionChart
            works={topicAndSearchWorks}
            activeMadhhab={madhhabFilter}
            activeEra={eraFilter}
            onSelectMadhhab={setMadhhabFilter}
            onSelectEra={setEraFilter}
          />

          {/* Primary Filter Bar: Era + Search + Add Work Action */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Dönem filtresi"
                className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
              >
                {ERA_FILTERS.map((era) => {
                  const active = eraFilter === era;
                  return (
                    <button
                      key={era}
                      type="button"
                      onClick={() => setEraFilter(era)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        active
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {era} ({eraCounts[era]})
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="library-madhhab-filter"
                  className="text-xs font-medium text-[#57534E] whitespace-nowrap"
                >
                  Mezhep / Ekol:
                </label>
                <select
                  id="library-madhhab-filter"
                  value={madhhabFilter}
                  onChange={(e) =>
                    setMadhhabFilter(e.target.value as 'Tümü' | ClassicalWork['madhhab'])
                  }
                  className="bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-xs font-medium text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  {MADHHAB_FILTERS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={libraryQuery}
                  onChange={(e) => setLibraryQuery(e.target.value)}
                  placeholder="Eser, müellif veya konu ara..."
                  aria-label="Dijital kütüphanede ara"
                  className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showAddForm ? (
                  <>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Formu Kapat</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Yeni Eser Ekle</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Subject Topic Filter Strip */}
          <div className="pt-2 pb-4 border-b border-[#E3DDD1] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#57534E]">
                Konu Başlıklarına Göre Filtrele
              </span>
              <div className="flex items-center gap-3 text-xs text-[#57534E] tabular-nums">
                <span>
                  {filteredWorks.length} / {allWorks.length} eser listeleniyor
                </span>
                {hasActiveLibraryFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-medium text-[#14532D] hover:underline cursor-pointer"
                  >
                    Filtreleri Sıfırla
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(['Tümü', ...LIBRARY_TOPICS] as const).map((topic) => {
                const active = topicFilter === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setTopicFilter(topic)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Schema-Aligned Add Work Form */}
          {showAddForm && (
            <form
              onSubmit={handleAddWork}
              className="bg-white border border-[#D6CEBE] rounded-md p-6 space-y-5"
            >
              <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    Envantere Yeni Fıkıh Eseri Ekle
                  </h2>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    Eklenen eserler tarayıcı belleğinde saklanır ve Veritabanı Şeması sorgu
                    önizlemesine anlık yansır.
                  </p>
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#991B1B]">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="new-work-title"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Eser Adı *
                  </label>
                  <input
                    id="new-work-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Örn. el-Fıkhu’l-İslâmî..."
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-work-author"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Müellif *
                  </label>
                  <input
                    id="new-work-author"
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Örn. İbn Rüşd el-Hafîd"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-work-category"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Temel Kaynak Katmanı
                  </label>
                  <select
                    id="new-work-category"
                    value={newSourceCategory}
                    onChange={(e) => setNewSourceCategory(e.target.value as SourceCategory)}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  >
                    {SOURCE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-work-era"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="new-work-era"
                    value={newEra}
                    onChange={(e) => setNewEra(e.target.value as LibraryEra)}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  >
                    <option value="Klasik">Klasik</option>
                    <option value="Modern">Modern</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-work-madhhab"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Mezhep / Ekol
                  </label>
                  <select
                    id="new-work-madhhab"
                    value={newMadhhab}
                    onChange={(e) =>
                      setNewMadhhab(e.target.value as ClassicalWork['madhhab'])
                    }
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  >
                    {MADHHAB_FILTERS.filter((m) => m !== 'Tümü').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-work-genre"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Eser Türü
                  </label>
                  <select
                    id="new-work-genre"
                    value={newGenre}
                    onChange={(e) => setNewGenre(e.target.value as ClassicalWork['genre'])}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  >
                    {GENRE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="new-work-lang"
                      className="block text-xs font-medium text-[#57534E] mb-1"
                    >
                      Dil
                    </label>
                    <select
                      id="new-work-lang"
                      value={newLanguage}
                      onChange={(e) =>
                        setNewLanguage(e.target.value as ClassicalWork['language'])
                      }
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    >
                      {LANGUAGE_OPTIONS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="new-work-year"
                      className="block text-xs font-medium text-[#57534E] mb-1"
                    >
                      {newEra === 'Klasik' ? 'Vefat (M.)' : 'Yayın Yılı'}
                    </label>
                    <input
                      id="new-work-year"
                      type="number"
                      value={newYear}
                      onChange={(e) => setNewYear(e.target.value)}
                      placeholder={newEra === 'Klasik' ? '1198' : '2020'}
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  Konu Başlıkları (eser_konulari) *
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {LIBRARY_TOPICS.map((topic) => {
                    const selected = newTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleToggleFormTopic(topic)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#F9F7F2] text-[#44403C] border-[#D6CEBE] hover:border-[#14532D]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="new-work-significance"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Kapsam ve Fıkıh Tarihindeki Yeri *
                  </label>
                  <textarea
                    id="new-work-significance"
                    rows={3}
                    value={newSignificance}
                    onChange={(e) => setNewSignificance(e.target.value)}
                    placeholder="Eserin ana muhtevası ve araştırmacılar için önemi..."
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="new-work-methodology"
                      className="block text-xs font-medium text-[#57534E] mb-1"
                    >
                      Telif Metodu
                    </label>
                    <input
                      id="new-work-methodology"
                      type="text"
                      value={newMethodology}
                      onChange={(e) => setNewMethodology(e.target.value)}
                      placeholder="Örn. Mukayeseli delil tahlili ve modern hukuk tasnifi"
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="new-work-volumes"
                        className="block text-xs font-medium text-[#57534E] mb-1"
                      >
                        Cilt Sayısı
                      </label>
                      <input
                        id="new-work-volumes"
                        type="text"
                        value={newVolumes}
                        onChange={(e) => setNewVolumes(e.target.value)}
                        placeholder="Örn. 4 cilt"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="new-work-commentary"
                        className="block text-xs font-medium text-[#57534E] mb-1"
                      >
                        Şerh / Hâşiye Kaynağı
                      </label>
                      <input
                        id="new-work-commentary"
                        type="text"
                        value={newCommentaryOf}
                        onChange={(e) => setNewCommentaryOf(e.target.value)}
                        placeholder="Varsa ana metin adı"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="new-work-isnad"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    İSNAD Atıf Künyesi (Opsiyonel)
                  </label>
                  <input
                    id="new-work-isnad"
                    type="text"
                    value={newIsnad}
                    onChange={(e) => setNewIsnad(e.target.value)}
                    placeholder="Boş bırakılırsa müellif ve eser adından otomatik oluşturulur"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-work-shamela"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Web / Shamela.ws Bağlantısı (Opsiyonel)
                  </label>
                  <input
                    id="new-work-shamela"
                    type="url"
                    value={newShamelaUrl}
                    onChange={(e) => setNewShamelaUrl(e.target.value)}
                    placeholder="https://islamansiklopedisi.org.tr/... veya https://shamela.ws/book/..."
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setFormError('');
                  }}
                  className="px-4 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                >
                  Kütüphaneye Kaydet
                </button>
              </div>
            </form>
          )}

          {/* Museum Accession Catalog Grid */}
          {filteredWorks.length === 0 ? (
            <div className="py-16 text-center bg-white border border-[#E3DDD1] rounded-md">
              <p className="font-serif text-2xl text-[#1C1917]">
                Seçili kriterlerle eşleşen eser bulunamadı
              </p>
              <p className="mt-2 text-sm text-[#57534E]">
                Dönem, konu başlığı veya mezhep filtresini genişleterek tekrar deneyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
              >
                Tüm Eserleri Göster
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredWorks.map((work) => {
                const isCopied = copiedId === work.id;
                const isCustom = customWorkIds.has(work.id);
                return (
                  <article
                    key={work.id}
                    className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pb-3 border-b border-[#EFEAE0]">
                        <div className="flex items-center gap-2">
                          <span className="font-mono tabular-nums text-[#14532D] font-medium">
                            {work.accession}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              work.era === 'Modern'
                                ? 'font-medium text-[#1E3A5F]'
                                : 'font-medium text-[#14532D]'
                            }
                          >
                            {work.era}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{work.language}</span>
                        </div>
                        <span>
                          {work.madhhab} · {work.genre} · {work.volumes}
                        </span>
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-3">
                        <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1C1917] leading-snug">
                          {work.title}
                        </h2>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomWork(work.id)}
                            aria-label={`${work.title} kaydını sil`}
                            className="p-1.5 text-[#78716C] hover:text-[#991B1B] rounded cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <p className="mt-1 text-sm font-medium text-[#44403C]">
                        {work.author}{' '}
                        <span className="font-mono text-xs text-[#78716C] tabular-nums">
                          ({formatWorkDate(work)})
                        </span>
                      </p>

                      <p className="mt-1.5 text-xs text-[#57534E]">
                        <span className="font-medium text-[#14532D]">
                          {resolveSourceCategory(work)}
                        </span>
                        {work.subCategory && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{work.subCategory}</span>
                          </>
                        )}
                      </p>

                      {work.commentaryOf && (
                        <p className="mt-2 text-xs text-[#1E3A5F]">
                          <span className="font-semibold">Metin–Şerh İlişkisi: </span>
                          {work.commentaryOf}
                        </p>
                      )}

                      <p className="mt-4 text-sm text-[#292524] leading-relaxed">
                        {work.significance}
                      </p>

                      <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
                        <span className="font-semibold text-[#1C1917]">Metot: </span>
                        {work.methodology}
                      </p>

                      <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
                        <span className="font-semibold text-[#1C1917]">Konu Başlıkları: </span>
                        {work.topics.join(' · ')}
                      </p>
                    </div>

                    {/* ISNAD Academic Citation & Shamela.ws Link Footer */}
                    <div className="mt-5 pt-4 border-t border-[#EFEAE0] space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="block text-[11px] font-mono text-[#78716C] mb-1">
                            İSNAD Atıf Künyesi
                          </span>
                          <p className="text-xs text-[#57534E] font-serif italic leading-relaxed">
                            {work.isnadCitation}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyIsnad(work)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                              <span>Kopyalandı</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Kopyala</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveFihristWork(work)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E5DEC9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ListTree className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                          <span>
                            Türkçe Fihrist ({getWorkFihrist(work).chapters.length} Bölüm)
                          </span>
                        </button>

                        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1.5">
                          {resolveWorkLinks(work).map((link, idx) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 text-xs underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                                idx === 0
                                  ? 'font-semibold text-[#14532D] hover:text-[#0F3F22] decoration-[#14532D]/35 hover:decoration-[#14532D]'
                                  : 'font-medium text-[#1E3A5F] hover:text-[#14532D] decoration-[#1E3A5F]/35 hover:decoration-[#14532D]'
                              }`}
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <TerimlerSozlugu variant="page" initialTermId={initialTermId} />
      )}

      {activeFihristWork && (
        <WorkFihristModal
          work={activeFihristWork}
          onClose={() => setActiveFihristWork(null)}
        />
      )}
    </div>
  );
}
