import { useEffect, useState } from 'react';
import { DefterimView } from './components/DefterimView';
import { FuruatView } from './components/FuruatView';
import { OPEN_TERIMLER_SOZLUGU_EVENT } from './components/GlossaryText';
import { HanimlaraOzelView } from './components/HanimlaraOzelView';
import { KaidelerView } from './components/KaidelerView';
import { KaynaklarView, type KaynaklarSubTab } from './components/KaynaklarView';
import { MeseleDetailView } from './components/MeseleDetailView';
import { MeselelerView } from './components/MeselelerView';
import { MirasHukukuView } from './components/MirasHukukuView';
import { MukayeseliFikihView } from './components/MukayeseliFikihView';
import { QuickSearchModal } from './components/QuickSearchModal';
import { SahabeGorusleriView } from './components/SahabeGorusleriView';
import { TabiinView } from './components/TabiinView';
import { TopBar } from './components/TopBar';
import { UsulView, type UsulSubTab } from './components/UsulView';
import { ZekatHesaplayiciView } from './components/ZekatHesaplayiciView';
import type { ComparativeTopicId } from './data/comparativeResearchFramework';
import type { ContemporaryCaseId } from './data/contemporaryFiqhModel';
import { FIQH_MESELELER } from './data/meseleler';
import type { CatalogTab, FiqhMesele, NavSection, ResearchNote } from './types/fiqh';

const STORAGE_KEYS = {
  meseleBookmarks: 'mizan_bookmarked_meseleler_v1',
  kaideBookmarks: 'mizan_bookmarked_kaideler_v1',
  notes: 'mizan_research_notes_v1',
};

const INITIAL_NOTES: ResearchNote[] = [
  {
    id: 'starter-1',
    title: 'Hanefî İstihsanı ile Mâlikî Maslahatı Arasındaki Metodolojik Kesişim',
    domain: 'Usûl & Metodoloji',
    citationRef: 'Serahsî, el-Mebsût, XII, 138; Şâtıbî, el-Muvâfakât, II, 283',
    content:
      'İstisnâ’ akdi ve örfe dayalı istisnalarda Hanefî fakihleri istihsan kavramını öne çıkarırken, Mâlikî ekolü aynı adalet gayesini mesâlih-i mürsele ve zararın izalesi ilkeleriyle temellendirmektedir.',
    updatedAt: '02.12.2026',
  },
  {
    id: 'starter-2',
    title: 'Mecelle Madde 3 ve Çağdaş Finans Sözleşmelerinde Maksat İlkesi',
    domain: 'Muamelat',
    citationRef: 'Mecelle-i Ahkâm-ı Adliyye, md. 3 & 118; İbn Âbidîn, Reddü’l-Muhtâr, V, 276',
    content:
      'Bey’ bi’l-vefâ tartışması, sözleşmeye verilen şeklî ismin değil gerçek iktisadî sonucun hukukî niteliği tayin ettiğini göstermektedir. Modern teminatlı finansman modellerinde bu ayrım belirleyicidir.',
    updatedAt: '02.12.2026',
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('meseleler');
  const [selectedMesele, setSelectedMesele] = useState<FiqhMesele | null>(null);
  const [istisareModeActive, setIstisareModeActive] = useState(false);
  const [catalogTab, setCatalogTab] = useState<CatalogTab>('mukayese');
  const [highlightedIntraId, setHighlightedIntraId] = useState<string | null>(null);
  const [highlightedScholarOpinionId, setHighlightedScholarOpinionId] = useState<string | null>(
    null,
  );
  const [highlightedComparisonIssueId, setHighlightedComparisonIssueId] = useState<string | null>(
    null,
  );
  const [selectedKaideId, setSelectedKaideId] = useState<string | null>(null);
  const [selectedUsulSourceId, setSelectedUsulSourceId] = useState<string | null>(null);
  const [selectedUsulSubTab, setSelectedUsulSubTab] = useState<UsulSubTab | null>(null);
  const [selectedContemporaryCaseId, setSelectedContemporaryCaseId] =
    useState<ContemporaryCaseId | null>(null);
  const [selectedComparativeTopicId, setSelectedComparativeTopicId] =
    useState<ComparativeTopicId | null>(null);
  const [selectedFuruatKitabId, setSelectedFuruatKitabId] = useState<string | null>(null);
  const [selectedSahabeId, setSelectedSahabeId] = useState<string | null>(null);
  const [selectedSahabeOpinionId, setSelectedSahabeOpinionId] = useState<string | null>(null);
  const [selectedTabiinId, setSelectedTabiinId] = useState<string | null>(null);
  const [selectedTabiinOpinionId, setSelectedTabiinOpinionId] = useState<string | null>(null);
  const [selectedKaynaklarSubTab, setSelectedKaynaklarSubTab] = useState<KaynaklarSubTab | null>(
    null,
  );
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [scrollToHaritaSignal, setScrollToHaritaSignal] = useState(0);
  const [scrollToCatalogSignal, setScrollToCatalogSignal] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

  const [bookmarkedMeseleIds, setBookmarkedMeseleIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.meseleBookmarks, ['seferilik-ve-kasr', 'bey-bil-vefa']),
  );

  const [bookmarkedKaideIds, setBookmarkedKaideIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.kaideBookmarks, ['kaide-2', 'kaide-17', 'kaide-36']),
  );

  const [notes, setNotes] = useState<ResearchNote[]>(() =>
    readStorage<ResearchNote[]>(STORAGE_KEYS.notes, INITIAL_NOTES),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.meseleBookmarks,
        JSON.stringify(bookmarkedMeseleIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedMeseleIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.kaideBookmarks,
        JSON.stringify(bookmarkedKaideIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedKaideIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedMesele) return;
    const handleOpenSozluk = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      setActiveSection('kaynaklar');
      setSelectedMesele(null);
      setIstisareModeActive(false);
      setSelectedKaynaklarSubTab('sozluk');
      setSelectedTermId(custom.detail ?? null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener(OPEN_TERIMLER_SOZLUGU_EVENT, handleOpenSozluk);
    return () => window.removeEventListener(OPEN_TERIMLER_SOZLUGU_EVENT, handleOpenSozluk);
  }, [selectedMesele]);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    setSelectedMesele(null);
    setIstisareModeActive(false);
    if (section !== 'usul') {
      setSelectedUsulSourceId(null);
      setSelectedUsulSubTab(null);
      setSelectedContemporaryCaseId(null);
      setSelectedComparativeTopicId(null);
    }
    if (section !== 'furuat') {
      setSelectedFuruatKitabId(null);
    }
    if (section !== 'sahabe') {
      setSelectedSahabeId(null);
      setSelectedSahabeOpinionId(null);
    }
    if (section !== 'tabiin') {
      setSelectedTabiinId(null);
      setSelectedTabiinOpinionId(null);
    }
    if (section !== 'kaynaklar') {
      setSelectedKaynaklarSubTab(null);
      setSelectedTermId(null);
    }
    if (section !== 'mukayese') {
      setHighlightedComparisonIssueId(null);
    }
  };

  const handleOpenTerimlerSozlugu = (termId?: string) => {
    setActiveSection('kaynaklar');
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setSelectedKaynaklarSubTab('sozluk');
    setSelectedTermId(termId ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHijriConverter = () => {
    setActiveSection('kaynaklar');
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setSelectedKaynaklarSubTab('tarih');
    setSelectedTermId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLibrarySchema = () => {
    setActiveSection('kaynaklar');
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setSelectedKaynaklarSubTab('sema');
    setSelectedTermId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMesele = (mesele: FiqhMesele) => {
    setActiveSection('meseleler');
    setSelectedMesele(mesele);
    setIstisareModeActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenIstisareMode = (mesele?: FiqhMesele) => {
    setActiveSection('meseleler');
    setSelectedMesele((prev) => mesele ?? prev ?? FIQH_MESELELER[0]);
    setIstisareModeActive(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchMeseleInIstisare = (mesele: FiqhMesele) => {
    setActiveSection('meseleler');
    setSelectedMesele(mesele);
    setIstisareModeActive(true);
  };

  const handleOpenIhtilafHaritasi = () => {
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setActiveSection('meseleler');
    setCatalogTab('mukayese');
    setScrollToHaritaSignal((n) => n + 1);
  };

  const handleOpenKavramHaritasi = () => {
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setActiveSection('meseleler');
    setCatalogTab('kavram-haritasi');
    setScrollToCatalogSignal((n) => n + 1);
  };

  const handleOpenMezhepKarsilastir = (issueId?: string) => {
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setActiveSection('mukayese');
    setHighlightedComparisonIssueId(issueId ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenIntraDispute = (disputeId: string) => {
    setSelectedMesele(null);
    setActiveSection('meseleler');
    setCatalogTab('mezhep-ici');
    setHighlightedScholarOpinionId(null);
    setHighlightedIntraId(disputeId);
  };

  const handleOpenScholarOpinion = (opinionId: string) => {
    setSelectedMesele(null);
    setActiveSection('meseleler');
    setCatalogTab('farkli-alimler');
    setHighlightedIntraId(null);
    setHighlightedScholarOpinionId(opinionId);
  };

  const handleOpenKaide = (kaideId: string) => {
    setSelectedMesele(null);
    setSelectedKaideId(kaideId);
    setActiveSection('kaideler');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUsulSource = (sourceId: string) => {
    setSelectedMesele(null);
    setSelectedUsulSourceId(sourceId);
    setSelectedUsulSubTab('edille');
    setActiveSection('usul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenContemporaryModel = (caseId?: ContemporaryCaseId) => {
    setSelectedMesele(null);
    setSelectedUsulSourceId(null);
    setSelectedComparativeTopicId(null);
    setSelectedContemporaryCaseId(caseId ?? null);
    setSelectedUsulSubTab('model');
    setActiveSection('usul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenComparativeFramework = (topicId?: ComparativeTopicId) => {
    setSelectedMesele(null);
    setSelectedUsulSourceId(null);
    setSelectedContemporaryCaseId(null);
    setSelectedComparativeTopicId(topicId ?? null);
    setSelectedUsulSubTab('karsilastirma');
    setActiveSection('usul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDigitalMethodology = () => {
    setSelectedMesele(null);
    setSelectedUsulSourceId(null);
    setSelectedContemporaryCaseId(null);
    setSelectedUsulSubTab('dijital');
    setActiveSection('usul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUsulQuiz = () => {
    setSelectedMesele(null);
    setSelectedUsulSourceId(null);
    setSelectedContemporaryCaseId(null);
    setSelectedUsulSubTab('sinama');
    setActiveSection('usul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFuruatKitab = (kitabId: string) => {
    setSelectedMesele(null);
    setSelectedFuruatKitabId(kitabId);
    setActiveSection('furuat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSahabeOpinion = (sahabeId: string, opinionId?: string) => {
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setSelectedSahabeId(sahabeId);
    setSelectedSahabeOpinionId(opinionId ?? null);
    setActiveSection('sahabe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTabiinOpinion = (tabiinId: string, opinionId?: string) => {
    setSelectedMesele(null);
    setIstisareModeActive(false);
    setSelectedTabiinId(tabiinId);
    setSelectedTabiinOpinionId(opinionId ?? null);
    setActiveSection('tabiin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMeseleBookmark = (id: string) => {
    setBookmarkedMeseleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleKaideBookmark = (id: string) => {
    setBookmarkedKaideIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddNote = (note: Omit<ResearchNote, 'id' | 'updatedAt'>) => {
    const today = new Date().toLocaleDateString('tr-TR');
    const newNote: ResearchNote = {
      ...note,
      id: `note-${Date.now()}`,
      updatedAt: today,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleUpdateNote = (id: string, patch: Partial<Omit<ResearchNote, 'id'>>) => {
    const today = new Date().toLocaleDateString('tr-TR');
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: today } : n)),
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSaveMarginNote = (mesele: FiqhMesele, noteText: string) => {
    handleAddNote({
      title: `${mesele.code} Şerhi: ${mesele.title}`,
      domain: mesele.domain,
      citationRef: `${mesele.code} · ${mesele.opinions.hanefi.classicalSource}`,
      content: noteText,
      linkedMeseleId: mesele.id,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C1917]">
      <TopBar
        activeSection={activeSection}
        isIstisareActive={activeSection === 'meseleler' && Boolean(selectedMesele) && istisareModeActive}
        onSelectSection={handleSelectSection}
        onOpenIstisare={() => handleOpenIstisareMode()}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {activeSection === 'meseleler' &&
          (selectedMesele ? (
            <MeseleDetailView
              mesele={selectedMesele}
              initialIstisareMode={istisareModeActive}
              onIstisareModeChange={setIstisareModeActive}
              onSwitchMeseleInIstisare={handleSwitchMeseleInIstisare}
              isBookmarked={bookmarkedMeseleIds.includes(selectedMesele.id)}
              onToggleBookmark={handleToggleMeseleBookmark}
              onBack={() => {
                setSelectedMesele(null);
                setIstisareModeActive(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectMesele={handleOpenMesele}
              onOpenKaide={handleOpenKaide}
              onOpenUsulSource={handleOpenUsulSource}
              onSaveMarginNote={handleSaveMarginNote}
            />
          ) : (
            <MeselelerView
              bookmarkedIds={bookmarkedMeseleIds}
              catalogTab={catalogTab}
              highlightedIntraId={highlightedIntraId}
              highlightedScholarOpinionId={highlightedScholarOpinionId}
              highlightedComparisonIssueId={highlightedComparisonIssueId}
              onCatalogTabChange={(tab) => {
                setCatalogTab(tab);
                if (tab !== 'mezhep-ici') setHighlightedIntraId(null);
                if (tab !== 'farkli-alimler') setHighlightedScholarOpinionId(null);
                if (tab !== 'mezhep-karsilastir') setHighlightedComparisonIssueId(null);
              }}
              onSelectMesele={handleOpenMesele}
              onOpenMeseleInIstisare={handleOpenIstisareMode}
              onToggleBookmark={handleToggleMeseleBookmark}
              onNavigateSection={handleSelectSection}
              onSaveComparisonNote={(title, domain, citationRef, content) =>
                handleAddNote({
                  title,
                  domain,
                  citationRef,
                  content,
                })
              }
              onOpenComparativeFramework={() => handleOpenComparativeFramework()}
              onOpenContemporaryModel={() => handleOpenContemporaryModel()}
              onOpenIntraDispute={handleOpenIntraDispute}
              onOpenKaide={handleOpenKaide}
              scrollToHaritaSignal={scrollToHaritaSignal}
              scrollToCatalogSignal={scrollToCatalogSignal}
            />
          ))}

        {activeSection === 'mukayese' && (
          <MukayeseliFikihView
            initialIssueId={highlightedComparisonIssueId}
            onOpenMesele={handleOpenMesele}
            onOpenMeseleInIstisare={handleOpenIstisareMode}
            onSaveComparisonNote={(title, domain, citationRef, content) =>
              handleAddNote({
                title,
                domain,
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'sahabe' && (
          <SahabeGorusleriView
            initialSahabeId={selectedSahabeId}
            initialOpinionId={selectedSahabeOpinionId}
            onOpenMesele={handleOpenMesele}
            onOpenKaide={handleOpenKaide}
            onOpenUsulSource={handleOpenUsulSource}
            onSaveSahabeNote={(title, domain, citationRef, content) =>
              handleAddNote({
                title,
                domain,
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'tabiin' && (
          <TabiinView
            initialTabiinId={selectedTabiinId}
            initialOpinionId={selectedTabiinOpinionId}
            onOpenMesele={handleOpenMesele}
            onOpenKaide={handleOpenKaide}
            onOpenUsulSource={handleOpenUsulSource}
            onOpenSahabe={(sahabeId) => handleOpenSahabeOpinion(sahabeId)}
            onSaveTabiinNote={(title, domain, citationRef, content) =>
              handleAddNote({
                title,
                domain,
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'furuat' && (
          <FuruatView
            initialKitabId={selectedFuruatKitabId}
            onOpenMesele={handleOpenMesele}
            onOpenKaide={handleOpenKaide}
            onOpenUsulSource={handleOpenUsulSource}
            onSaveKitabNote={(title, citationRef, content) =>
              handleAddNote({
                title,
                domain: 'Genel Not',
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'miras' && (
          <MirasHukukuView
            bookmarkedMeseleIds={bookmarkedMeseleIds}
            onToggleMeseleBookmark={handleToggleMeseleBookmark}
            onSelectMesele={handleOpenMesele}
            onOpenMeseleInIstisare={handleOpenIstisareMode}
            onOpenKaide={handleOpenKaide}
            onSaveFeraizNote={(title, citationRef, content) =>
              handleAddNote({
                title,
                domain: 'Miras Hukuku',
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'zekat' && (
          <ZekatHesaplayiciView
            bookmarkedMeseleIds={bookmarkedMeseleIds}
            onToggleMeseleBookmark={handleToggleMeseleBookmark}
            onSelectMesele={handleOpenMesele}
            onOpenMeseleInIstisare={handleOpenIstisareMode}
            onSaveZekatNote={(title, citationRef, content) =>
              handleAddNote({
                title,
                domain: 'İbadet',
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'hanimlar' && (
          <HanimlaraOzelView
            onNavigateSection={handleSelectSection}
            onSaveHanimlarNote={(title, citationRef, content) =>
              handleAddNote({
                title,
                domain: 'İbadet',
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'usul' && (
          <UsulView
            initialSourceId={selectedUsulSourceId}
            initialSubTab={selectedUsulSubTab}
            initialCaseId={selectedContemporaryCaseId}
            initialComparativeTopicId={selectedComparativeTopicId}
            onOpenKaide={handleOpenKaide}
            onOpenMesele={handleOpenMesele}
            onOpenSahabe={(sahabeId) => handleOpenSahabeOpinion(sahabeId)}
            onSaveOutlineToDefterim={(title, content) => {
              const lower = title.toLocaleLowerCase('tr');
              const citationRef = lower.includes('karşılaştırmalı')
                ? 'Mîzân · Klasik–Güncel Karşılaştırmalı Fıkıh Araştırma Çerçevesi'
                : lower.includes('sınama')
                  ? 'Mîzân · Usûl Bilgi Sınama (Edille-i Şer’iyye ve Kıyas)'
                  : lower.includes('çağdaş')
                    ? 'Mîzân · Çağdaş Nevâzil ve Klasik Usûl Uygulama Modeli'
                    : lower.includes('dijital')
                      ? 'Mîzân · 5 Adımlı Dijital Fıkıh Analiz Metodolojisi'
                      : 'Mîzân · 8 Aşamalı Akademik Fıkıh Araştırma Rehberi';
              handleAddNote({
                title,
                domain: 'Usûl & Metodoloji',
                citationRef,
                content,
              });
            }}
          />
        )}

        {activeSection === 'kaideler' && (
          <KaidelerView
            initialKaideId={selectedKaideId}
            bookmarkedKaideIds={bookmarkedKaideIds}
            onToggleKaideBookmark={handleToggleKaideBookmark}
            onOpenMesele={handleOpenMesele}
            onOpenUsulSource={handleOpenUsulSource}
            onSaveKaideNote={(title, citationRef, content) =>
              handleAddNote({
                title,
                domain: 'Usûl & Metodoloji',
                citationRef,
                content,
              })
            }
          />
        )}

        {activeSection === 'kaynaklar' && (
          <KaynaklarView
            initialSubTab={selectedKaynaklarSubTab}
            initialTermId={selectedTermId}
          />
        )}

        {activeSection === 'defterim' && (
          <DefterimView
            bookmarkedMeseleIds={bookmarkedMeseleIds}
            bookmarkedKaideIds={bookmarkedKaideIds}
            notes={notes}
            onOpenMesele={handleOpenMesele}
            onOpenKaide={handleOpenKaide}
            onToggleMeseleBookmark={handleToggleMeseleBookmark}
            onToggleKaideBookmark={handleToggleKaideBookmark}
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
          />
        )}
      </main>

      {/* Quiet Archival Institutional Footer */}
      <footer className="border-t border-[#E3DDD1] bg-[#F1EDE4]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-serif text-base font-semibold text-[#1C1917]">
              Mîzân · İslam Fıkhı Araştırmaları
            </span>
            <p className="mt-1">
              İlmî inceleme ve mukayeseli fıkıh eğitimi için hazırlanmış kaynak arşivi; şahsî
              fetva makamı yerine geçmez.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectSection('meseleler')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Meseleler
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('mukayese')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Mukayeseli Fıkıh
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('sahabe')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Sahâbe Görüşleri
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('tabiin')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Tâbiûn Fıkhı
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('furuat')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Fürûât
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('miras')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Miras Hukuku
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('zekat')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Zekât Hesaplama
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('hanimlar')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Hanımlara Özel (Hanefî)
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('usul')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Usûl
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('kaideler')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Kaideler
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('kaynaklar')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Kaynaklar
            </button>
            <button
              type="button"
              onClick={() => handleOpenTerimlerSozlugu()}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Terimler Sözlüğü
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('defterim')}
              className="hover:text-[#14532D] transition-colors cursor-pointer"
            >
              Defterim
            </button>
          </div>
        </div>
      </footer>

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectMesele={handleOpenMesele}
        onSelectFuruatKitab={handleOpenFuruatKitab}
        onSelectIntraDispute={handleOpenIntraDispute}
        onSelectScholarOpinion={handleOpenScholarOpinion}
        onSelectSahabeOpinion={handleOpenSahabeOpinion}
        onSelectTabiinOpinion={handleOpenTabiinOpinion}
        onSelectKaide={handleOpenKaide}
        onOpenIstisareMode={() => handleOpenIstisareMode()}
        onOpenMezhepKarsilastir={handleOpenMezhepKarsilastir}
        onOpenIhtilafHaritasi={handleOpenIhtilafHaritasi}
        onOpenKavramHaritasi={handleOpenKavramHaritasi}
        onOpenHijriConverter={handleOpenHijriConverter}
        onOpenLibrarySchema={handleOpenLibrarySchema}
        onOpenTerimlerSozlugu={handleOpenTerimlerSozlugu}
        onOpenComparativeFramework={handleOpenComparativeFramework}
        onOpenContemporaryModel={handleOpenContemporaryModel}
        onOpenDigitalMethodology={handleOpenDigitalMethodology}
        onOpenUsulQuiz={handleOpenUsulQuiz}
        onNavigateSection={handleSelectSection}
      />
    </div>
  );
}
