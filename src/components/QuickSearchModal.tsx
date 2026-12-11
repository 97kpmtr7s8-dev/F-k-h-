import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CLASSICAL_WORKS } from '../data/libraryAndGlossary';
import { resolveSourceCategory } from '../data/primarySourcesCatalog';
import { FURUAT_KITABLARI } from '../data/furuatData';
import { INDEPENDENT_SCHOLARS } from '../data/farkliAlimler';
import { HANIMLAR_HANEFI_FATWAS } from '../data/hanimlarHanefiFikhi';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  COMPARATIVE_TOPIC_DOSSIERS,
  type ComparativeTopicId,
} from '../data/comparativeResearchFramework';
import {
  CONTEMPORARY_CASE_MODELS,
  type ContemporaryCaseId,
} from '../data/contemporaryFiqhModel';
import {
  DIGITAL_CASE_PROFILES,
  DIGITAL_FIQH_STEPS,
} from '../data/digitalFiqhMethodology';
import {
  METHODOLOGY_WORKFLOW_STAGES,
  USUL_METHODOLOGY_PRINCIPLES,
} from '../data/methodologyGuide';
import { MEZHEP_ICI_IHTILAFLAR } from '../data/mezhepIciIhtilaflar';
import {
  EXTENDED_MADHHAB_META,
  EXTENDED_MADHHAB_ORDER,
  MULTI_SCHOOL_ISSUES,
} from '../data/mezhepKarsilastirma';
import { SAHABE_PROFILES } from '../data/sahabeGorusleri';
import { TABIIN_DEBATES, TABIIN_PROFILES } from '../data/tabiinFikhi';
import { SCHOLARLY_GLOSSARY } from '../data/scholarlyTerms';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import type { FiqhMesele, NavSection } from '../types/fiqh';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onSelectFuruatKitab: (kitabId: string) => void;
  onSelectIntraDispute: (disputeId: string) => void;
  onSelectScholarOpinion: (opinionId: string) => void;
  onSelectSahabeOpinion?: (sahabeId: string, opinionId?: string) => void;
  onSelectTabiinOpinion?: (tabiinId: string, opinionId?: string) => void;
  onSelectKaide: (kaideId: string) => void;
  onOpenIstisareMode?: () => void;
  onOpenMezhepKarsilastir?: (issueId?: string) => void;
  onOpenIhtilafHaritasi?: () => void;
  onOpenKavramHaritasi?: () => void;
  onOpenHijriConverter?: () => void;
  onOpenLibrarySchema?: () => void;
  onOpenTerimlerSozlugu?: (termId?: string) => void;
  onOpenComparativeFramework?: (topicId?: ComparativeTopicId) => void;
  onOpenContemporaryModel?: (caseId?: ContemporaryCaseId) => void;
  onOpenDigitalMethodology?: () => void;
  onOpenUsulQuiz?: () => void;
  onNavigateSection: (section: NavSection) => void;
}

interface SearchHit {
  id: string;
  category:
    | 'Mezhep Karşılaştırma'
    | 'Zekât Hesaplama'
    | 'Hanımlara Özel (Hanefî)'
    | 'Fıkhî Kavram Haritası'
    | 'Mukayeseli İhtilaf Haritası'
    | 'Veritabanı Şeması'
    | 'Tarih Dönüştürücü'
    | 'Karşılaştırmalı Çerçeve'
    | 'Çağdaş Analiz Modeli'
    | 'Usûl Bilgi Sınama'
    | 'İstişare Modu'
    | 'Terimler Sözlüğü'
    | 'Sahâbe Görüşü'
    | 'Tâbiûn Görüşü'
    | 'Mesele'
    | 'Fürûât Kitâbı'
    | 'Mezhep İçi İhtilaf'
    | 'Farklı Düşünen Âlim'
    | 'Mecelle Kaidesi'
    | 'Usûl Delili'
    | 'Metodoloji Rehberi'
    | 'Kütüphane Eseri'
    | 'Istılah';
  title: string;
  subtitle: string;
  onSelect: () => void;
}

export function QuickSearchModal({
  open,
  onClose,
  onSelectMesele,
  onSelectFuruatKitab,
  onSelectIntraDispute,
  onSelectScholarOpinion,
  onSelectSahabeOpinion,
  onSelectTabiinOpinion,
  onSelectKaide,
  onOpenIstisareMode,
  onOpenMezhepKarsilastir,
  onOpenIhtilafHaritasi,
  onOpenKavramHaritasi,
  onOpenHijriConverter,
  onOpenLibrarySchema,
  onOpenTerimlerSozlugu,
  onOpenComparativeFramework,
  onOpenContemporaryModel,
  onOpenDigitalMethodology,
  onOpenUsulQuiz,
  onNavigateSection,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const hits: SearchHit[] = [];

    if (
      onOpenMezhepKarsilastir &&
      (!q ||
        'mezhep karşılaştırma'.includes(q) ||
        'mezhep karsilastirma'.includes(q) ||
        'dört mezhep'.includes(q) ||
        'dort mezhep'.includes(q) ||
        '8 mezhep'.includes(q) ||
        'hanefi'.includes(q) ||
        'hanefî'.includes(q) ||
        'safii'.includes(q) ||
        'şâfiî'.includes(q) ||
        'maliki'.includes(q) ||
        'mâlikî'.includes(q) ||
        'hanbeli'.includes(q) ||
        'hanbelî'.includes(q) ||
        'zahiri'.includes(q) ||
        'zâhirî'.includes(q) ||
        'caferi'.includes(q) ||
        'ca’ferî'.includes(q) ||
        'zeydi'.includes(q) ||
        'zeydî'.includes(q) ||
        'ibazi'.includes(q) ||
        'ibâzî'.includes(q) ||
        'mukayeseli'.includes(q) ||
        'benzerlik'.includes(q) ||
        'ayrışma'.includes(q) ||
        'yakınlık'.includes(q))
    ) {
      hits.push({
        id: 'mezhep-karsilastir-shortcut',
        category: 'Mezhep Karşılaştırma',
        title: `Mukayeseli Fıkıh Modülü · Dört Mezhep & 8 Ekol Benzerlik ve Ayrışma Analizi`,
        subtitle:
          'Hanefî, Şâfiî, Mâlikî, Hanbelî ile Zâhirî, Ca’ferî, Zeydî ve İbâzî ekollerinin ortak noktaları, ayrışma sebepleri ve yakınlık matrisi.',
        onSelect: () => {
          onOpenMezhepKarsilastir();
          onClose();
        },
      });
    }

    if (onOpenMezhepKarsilastir && q) {
      for (const issue of MULTI_SCHOOL_ISSUES) {
        const schoolHay = EXTENDED_MADHHAB_ORDER.map(
          (sId) => `${EXTENDED_MADHHAB_META[sId].name} ${issue.schools[sId].ruling}`,
        ).join(' ');
        const hay =
          `${issue.code} ${issue.title} ${issue.domain} ${issue.corePivot} ${schoolHay}`.toLocaleLowerCase(
            'tr',
          );
        if (hay.includes(q)) {
          hits.push({
            id: `mzk-${issue.id}`,
            category: 'Mezhep Karşılaştırma',
            title: `${issue.code} · ${issue.title} (8 Mezhep)`,
            subtitle: `${issue.domain} — ${issue.corePivot}`,
            onSelect: () => {
              onOpenMezhepKarsilastir(issue.id);
              onClose();
            },
          });
        }
      }
    }

    if (
      !q ||
      'zekat'.includes(q) ||
      'zekât'.includes(q) ||
      'nisap'.includes(q) ||
      'nisâb'.includes(q) ||
      'altın'.includes(q) ||
      'altin'.includes(q) ||
      'gümüş'.includes(q) ||
      'gumus'.includes(q) ||
      'ziynet'.includes(q) ||
      'ticaret malı'.includes(q) ||
      'borç'.includes(q)
    ) {
      hits.push({
        id: 'zekat-hesaplayici-shortcut',
        category: 'Zekât Hesaplama',
        title: 'Dört Mezhebe Göre Zekât Hesaplama · Altın, Gümüş, Ticaret Malları ve Borçlar',
        subtitle:
          'Hanefî, Şâfiî, Mâlikî ve Hanbelî mezheplerinin nisap, ziynet, damm ve borç mahsubu kurallarıyla canlı zekât kıyası.',
        onSelect: () => {
          onNavigateSection('zekat');
          onClose();
        },
      });
    }

    if (
      !q ||
      'hanım'.includes(q) ||
      'hanim'.includes(q) ||
      'hanımlar'.includes(q) ||
      'hanimlar'.includes(q) ||
      'kadın'.includes(q) ||
      'kadin'.includes(q) ||
      'hayız'.includes(q) ||
      'hayiz'.includes(q) ||
      'âdet'.includes(q) ||
      'adet'.includes(q) ||
      'nifas'.includes(q) ||
      'nifâs'.includes(q) ||
      'lohusa'.includes(q) ||
      'istihaze'.includes(q) ||
      'istihâze'.includes(q) ||
      'iddet'.includes(q) ||
      'mehir'.includes(q) ||
      'nafaka'.includes(q) ||
      'gusül'.includes(q) ||
      'oje'.includes(q)
    ) {
      hits.push({
        id: 'hanimlar-hanefi-shortcut',
        category: 'Hanımlara Özel (Hanefî)',
        title: `Hanımlara Özel Hanefî Fıkhı · Özel Hâller, Hesaplayıcı, Haklar & ${HANIMLAR_HANEFI_FATWAS.length} Mesele`,
        subtitle:
          'Yalnızca Hanefî mezhebine göre hayız/nifâs/istihâze cetveli, canlı hesaplayıcı, mehir-nafaka hakları ve soru-cevap rehberi.',
        onSelect: () => {
          onNavigateSection('hanimlar');
          onClose();
        },
      });
    }

    if (q) {
      for (const fatwa of HANIMLAR_HANEFI_FATWAS) {
        const hay =
          `${fatwa.code} ${fatwa.question} ${fatwa.hanefiVerdict} ${fatwa.shortAnswer} ${fatwa.categoryLabel}`.toLocaleLowerCase(
            'tr',
          );
        if (hay.includes(q)) {
          hits.push({
            id: `hnf-${fatwa.id}`,
            category: 'Hanımlara Özel (Hanefî)',
            title: `${fatwa.code} · ${fatwa.question}`,
            subtitle: `Hanefî Hükmü: ${fatwa.hanefiVerdict}`,
            onSelect: () => {
              onNavigateSection('hanimlar');
              onClose();
            },
          });
        }
      }
    }

    if (
      onOpenKavramHaritasi &&
      (!q ||
        'fıkhî kavram haritası'.includes(q) ||
        'fikhi kavram haritasi'.includes(q) ||
        'kavram haritası'.includes(q) ||
        'kavram haritasi'.includes(q) ||
        'delil paydaşlığı'.includes(q) ||
        'delil paydasligi'.includes(q) ||
        'sebep benzerliği'.includes(q) ||
        'sebep benzerligi'.includes(q) ||
        'illet'.includes(q) ||
        'ilişki'.includes(q) ||
        'iliski'.includes(q) ||
        'ağ'.includes(q) ||
        'd3'.includes(q))
    ) {
      hits.push({
        id: 'kavram-haritasi-shortcut',
        category: 'Fıkhî Kavram Haritası',
        title: 'Fıkhî Kavram Haritası · Delil Paydaşlığı ve Sebep Benzerliği Ağı',
        subtitle:
          'Meseleler arasındaki ortak delil, sebep/illet, Mecelle kaidesi ve teknik ıstılah bağlarını D3.js etkileşimli ağında keşfedin.',
        onSelect: () => {
          onOpenKavramHaritasi();
          onClose();
        },
      });
    }

    if (
      onOpenIhtilafHaritasi &&
      (!q ||
        'mukayeseli ihtilaf haritası'.includes(q) ||
        'ihtilaf haritasi'.includes(q) ||
        'dağılım'.includes(q) ||
        'dagilim'.includes(q) ||
        'kiriş'.includes(q) ||
        'matris'.includes(q) ||
        'infirad'.includes(q) ||
        'infirâd'.includes(q) ||
        'd3'.includes(q))
    ) {
      hits.push({
        id: 'ihtilaf-haritasi-shortcut',
        category: 'Mukayeseli İhtilaf Haritası',
        title: 'Mukayeseli İhtilaf Haritası · D3.js Mezhepler Arası Dağılım',
        subtitle:
          'Dört mezhebin kiriş ağı, alan × mezhep yoğunluk matrisi ve beşli hüküm profili dağılımını inceleyin.',
        onSelect: () => {
          onOpenIhtilafHaritasi();
          onClose();
        },
      });
    }

    if (
      onOpenLibrarySchema &&
      (!q ||
        'veritabanı şeması'.includes(q) ||
        'veritabani semasi'.includes(q) ||
        'dijital kütüphane'.includes(q) ||
        'dijital kutuphane'.includes(q) ||
        'temel kaynak'.includes(q) ||
        'kütüb-i sitte'.includes(q) ||
        'kutub-i sitte'.includes(q) ||
        'sql'.includes(q) ||
        'postgres'.includes(q) ||
        'şema'.includes(q) ||
        'sema'.includes(q))
    ) {
      hits.push({
        id: 'library-schema-shortcut',
        category: 'Veritabanı Şeması',
        title: 'Temel Kaynaklar Veritabanı Şeması ve 5 Katmanlı Dijital Kütüphane',
        subtitle:
          'Kur’ân, Kütüb-i Sitte, Fıkıh Usûlü, Fürû ve Çağdaş kaynakları modelleyen 10 tablolu PostgreSQL şeması ve canlı SQL.',
        onSelect: () => {
          onOpenLibrarySchema();
          onClose();
        },
      });
    }

    if (
      onOpenHijriConverter &&
      (!q ||
        'hicri'.includes(q) ||
        'hicrî'.includes(q) ||
        'miladi'.includes(q) ||
        'miladî'.includes(q) ||
        'tarih dönüştürücü'.includes(q) ||
        'tarih donusturucu'.includes(q) ||
        'takvim'.includes(q) ||
        'kameri'.includes(q) ||
        'kamerî'.includes(q) ||
        'havl'.includes(q) ||
        'iddet'.includes(q))
    ) {
      hits.push({
        id: 'hijri-converter-shortcut',
        category: 'Tarih Dönüştürücü',
        title: 'Hicrî–Miladî Tarih Dönüştürücü ve Fıkhî Süre Hesaplayıcı',
        subtitle:
          'Tam tarih ve İSNAD vefat yılı dönüşümü (1582 Jülyen–Gregoryen destekli) ile zekât havli ve iddet hesaplayıcı.',
        onSelect: () => {
          onOpenHijriConverter();
          onClose();
        },
      });
    }

    if (
      onOpenComparativeFramework &&
      (!q ||
        'karşılaştırmalı araştırma çerçevesi'.includes(q) ||
        'karsilastirmali arastirma cercevesi'.includes(q) ||
        'şablon'.includes(q) ||
        'sablon'.includes(q) ||
        'tarihsel gelişim'.includes(q) ||
        'tarihsel gelisim'.includes(q) ||
        'sabit'.includes(q) ||
        'müteğayyir'.includes(q) ||
        'klasik güncel'.includes(q) ||
        'klasik guncel'.includes(q))
    ) {
      hits.push({
        id: 'comparative-framework-shortcut',
        category: 'Karşılaştırmalı Çerçeve',
        title: 'Klasik–Güncel Karşılaştırmalı Araştırma Çerçevesi ve Analiz Şablonu',
        subtitle:
          '6 aşamalı metodoloji, 6 örnek tarihsel-güncel dosya ve dışa aktarılabilir karşılaştırmalı çalışma şablonu.',
        onSelect: () => {
          onOpenComparativeFramework();
          onClose();
        },
      });
    }

    if (onOpenComparativeFramework && q) {
      for (const dossier of COMPARATIVE_TOPIC_DOSSIERS) {
        const hay = `${dossier.code} ${dossier.title} ${dossier.classicalConcept} ${dossier.contemporaryCounterpart} ${dossier.domain}`.toLocaleLowerCase('tr');
        if (hay.includes(q)) {
          hits.push({
            id: `comp-${dossier.id}`,
            category: 'Karşılaştırmalı Çerçeve',
            title: `${dossier.code} · ${dossier.title}`,
            subtitle: `${dossier.classicalConcept} ↔ ${dossier.contemporaryCounterpart}`,
            onSelect: () => {
              onOpenComparativeFramework(dossier.id);
              onClose();
            },
          });
        }
      }
    }

    if (
      onOpenContemporaryModel &&
      (!q ||
        'çağdaş analiz modeli'.includes(q) ||
        'cagdas analiz modeli'.includes(q) ||
        'nevazil'.includes(q) ||
        'nevâzil'.includes(q) ||
        'biyoetik'.includes(q) ||
        'kripto'.includes(q) ||
        'kıyas'.includes(q) ||
        'maslahat'.includes(q) ||
        'örf'.includes(q))
    ) {
      hits.push({
        id: 'contemporary-model-shortcut',
        category: 'Çağdaş Analiz Modeli',
        title: 'Çağdaş Nevâzil Analiz Çerçevesi ve Klasik Usûl Uygulama Modeli',
        subtitle:
          'Kripto paralar, CRISPR/biyoetik, organ nakli, yapay zekâ ve yeşil ekonomide kıyâs, maslahat ve sahih örf modeli.',
        onSelect: () => {
          onOpenContemporaryModel();
          onClose();
        },
      });
    }

    if (
      onOpenUsulQuiz &&
      (!q ||
        'usûl bilgi sınama'.includes(q) ||
        'usul bilgi sinama'.includes(q) ||
        'sınama'.includes(q) ||
        'sinama'.includes(q) ||
        'test'.includes(q) ||
        'quiz'.includes(q) ||
        'soru'.includes(q) ||
        'kıyas'.includes(q) ||
        'kiyas'.includes(q) ||
        'edille'.includes(q))
    ) {
      hits.push({
        id: 'usul-quiz-shortcut',
        category: 'Usûl Bilgi Sınama',
        title: 'Usûl Bilgi Sınama · Edille-i Şer’iyye ve Kıyas Yöntemleri',
        subtitle:
          'Aslî ve fer’î deliller, kıyas rükünleri ve illet tespiti üzerine rastgele sorularla bilginizi pekiştirin.',
        onSelect: () => {
          onOpenUsulQuiz();
          onClose();
        },
      });
    }

    if (
      onOpenIstisareMode &&
      (!q ||
        'istişare modu'.includes(q) ||
        'istisare modu'.includes(q) ||
        'radyal grafik'.includes(q) ||
        'delil gücü'.includes(q) ||
        'tercih yoğunluğu'.includes(q) ||
        'müzakere'.includes(q))
    ) {
      hits.push({
        id: 'istisare-mode-shortcut',
        category: 'İstişare Modu',
        title: 'İstişare Modu · Radyal Ağırlık Grafiği ve Karşılaştırmalı Tablo',
        subtitle:
          'Dört mezhebin delil gücü ve tercih yoğunluğunu D3.js radyal grafik ve istişare tablosunda müzakere edin.',
        onSelect: () => {
          onOpenIstisareMode();
          onClose();
        },
      });
    }

    if (
      onOpenTerimlerSozlugu &&
      (!q ||
        'terimler sözlüğü'.includes(q) ||
        'terimler sozlugu'.includes(q) ||
        'sözlük'.includes(q) ||
        'sozluk'.includes(q) ||
        'ıstılah'.includes(q) ||
        'istilah'.includes(q) ||
        'kavram'.includes(q))
    ) {
      hits.push({
        id: 'terimler-sozlugu-shortcut',
        category: 'Terimler Sözlüğü',
        title: `Fıkıh Terimleri Sözlüğü (${SCHOLARLY_GLOSSARY.length} Terim)`,
        subtitle:
          'Usûl, muamelat, ibadet ve ahvâl-i şahsiyye teknik terimlerinin kısa tanımları, kökenleri ve mezhep farkları.',
        onSelect: () => {
          onOpenTerimlerSozlugu();
          onClose();
        },
      });
    }

    for (const m of FIQH_MESELELER) {
      if (
        !q ||
        m.title.toLocaleLowerCase('tr').includes(q) ||
        m.summary.toLocaleLowerCase('tr').includes(q) ||
        m.domain.toLocaleLowerCase('tr').includes(q) ||
        m.code.toLocaleLowerCase('tr').includes(q)
      ) {
        hits.push({
          id: `m-${m.id}`,
          category: 'Mesele',
          title: `${m.code} · ${m.title}`,
          subtitle: m.summary,
          onSelect: () => {
            onSelectMesele(m);
            onClose();
          },
        });
      }
    }

    for (const f of FURUAT_KITABLARI) {
      if (
        !q ||
        f.kitabTitle.toLocaleLowerCase('tr').includes(q) ||
        f.turkishTitle.toLocaleLowerCase('tr').includes(q) ||
        f.quarter.toLocaleLowerCase('tr').includes(q) ||
        f.code.toLocaleLowerCase('tr').includes(q) ||
        f.summary.toLocaleLowerCase('tr').includes(q) ||
        'fürûât'.includes(q) ||
        'furuat'.includes(q) ||
        f.subBabs.some((b) => b.title.toLocaleLowerCase('tr').includes(q))
      ) {
        hits.push({
          id: `f-${f.id}`,
          category: 'Fürûât Kitâbı',
          title: `${f.code} · ${f.kitabTitle} (${f.turkishTitle})`,
          subtitle: `${f.quarter} — ${f.summary}`,
          onSelect: () => {
            onSelectFuruatKitab(f.id);
            onClose();
          },
        });
      }
    }

    for (const d of MEZHEP_ICI_IHTILAFLAR) {
      if (
        !q ||
        d.title.toLocaleLowerCase('tr').includes(q) ||
        d.summary.toLocaleLowerCase('tr').includes(q) ||
        d.axis.toLocaleLowerCase('tr').includes(q) ||
        d.code.toLocaleLowerCase('tr').includes(q)
      ) {
        hits.push({
          id: `mi-${d.id}`,
          category: 'Mezhep İçi İhtilaf',
          title: `${d.code} · ${d.title}`,
          subtitle: `${d.axis} — ${d.muftaBih}`,
          onSelect: () => {
            onSelectIntraDispute(d.id);
            onClose();
          },
        });
      }
    }

    for (const scholar of INDEPENDENT_SCHOLARS) {
      for (const op of scholar.distinctOpinions) {
        if (
          !q ||
          scholar.name.toLocaleLowerCase('tr').includes(q) ||
          scholar.schoolAffiliation.toLocaleLowerCase('tr').includes(q) ||
          op.title.toLocaleLowerCase('tr').includes(q) ||
          op.code.toLocaleLowerCase('tr').includes(q) ||
          op.scholarPosition.toLocaleLowerCase('tr').includes(q) ||
          op.source.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `fa-${op.id}`,
            category: 'Farklı Düşünen Âlim',
            title: `${op.code} · ${scholar.name} — ${op.title}`,
            subtitle: op.scholarPosition,
            onSelect: () => {
              onSelectScholarOpinion(op.id);
              onClose();
            },
          });
        }
      }
    }

    for (const k of MECELLE_KAIDELERI) {
      if (
        !q ||
        k.turkishText.toLocaleLowerCase('tr').includes(q) ||
        k.modernMeaning.toLocaleLowerCase('tr').includes(q) ||
        `madde ${k.articleNumber}`.includes(q)
      ) {
        hits.push({
          id: `k-${k.id}`,
          category: 'Mecelle Kaidesi',
          title: `Madde ${k.articleNumber} · ${k.turkishText}`,
          subtitle: k.modernMeaning,
          onSelect: () => {
            onSelectKaide(k.id);
            onClose();
          },
        });
      }
    }

    if (q) {
      for (const cCase of CONTEMPORARY_CASE_MODELS) {
        if (
          cCase.title.toLocaleLowerCase('tr').includes(q) ||
          cCase.label.toLocaleLowerCase('tr').includes(q) ||
          cCase.category.toLocaleLowerCase('tr').includes(q) ||
          cCase.coreQuestion.toLocaleLowerCase('tr').includes(q) ||
          cCase.tekyif.toLocaleLowerCase('tr').includes(q) ||
          cCase.technicalSummary.toLocaleLowerCase('tr').includes(q) ||
          cCase.kiyas.asl.toLocaleLowerCase('tr').includes(q) ||
          cCase.kiyas.illet.toLocaleLowerCase('tr').includes(q) ||
          cCase.orf.sahihOrf.toLocaleLowerCase('tr').includes(q) ||
          cCase.code.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `cm-${cCase.id}`,
            category: 'Çağdaş Analiz Modeli',
            title: `${cCase.code} · ${cCase.title}`,
            subtitle: cCase.coreQuestion,
            onSelect: () => {
              if (onOpenContemporaryModel) {
                onOpenContemporaryModel(cCase.id);
              } else {
                onNavigateSection('usul');
              }
              onClose();
            },
          });
        }
      }

      for (const profile of DIGITAL_CASE_PROFILES) {
        if (
          profile.title.toLocaleLowerCase('tr').includes(q) ||
          profile.domainContext.toLocaleLowerCase('tr').includes(q) ||
          profile.coreQuestion.toLocaleLowerCase('tr').includes(q) ||
          profile.conditionalVerdict.toLocaleLowerCase('tr').includes(q) ||
          'dijital fıkıh'.includes(q) ||
          'yapay zeka'.includes(q) ||
          'kripto'.includes(q) ||
          'nft'.includes(q)
        ) {
          hits.push({
            id: `dc-${profile.id}`,
            category: 'Metodoloji Rehberi',
            title: `Dijital Fıkıh Örneği · ${profile.title}`,
            subtitle: profile.coreQuestion,
            onSelect: () => {
              if (onOpenDigitalMethodology) {
                onOpenDigitalMethodology();
              } else {
                onNavigateSection('usul');
              }
              onClose();
            },
          });
        }
      }

      for (const dStep of DIGITAL_FIQH_STEPS) {
        if (
          dStep.title.toLocaleLowerCase('tr').includes(q) ||
          dStep.shortTitle.toLocaleLowerCase('tr').includes(q) ||
          dStep.usulBasis.toLocaleLowerCase('tr').includes(q) ||
          dStep.summary.toLocaleLowerCase('tr').includes(q) ||
          'dijital fıkıh'.includes(q) ||
          '5 adım'.includes(q)
        ) {
          hits.push({
            id: `ds-${dStep.id}`,
            category: 'Metodoloji Rehberi',
            title: `Dijital Fıkıh Adım ${dStep.stepNumber} · ${dStep.title}`,
            subtitle: `${dStep.usulBasis} — ${dStep.summary}`,
            onSelect: () => {
              if (onOpenDigitalMethodology) {
                onOpenDigitalMethodology();
              } else {
                onNavigateSection('usul');
              }
              onClose();
            },
          });
        }
      }

      for (const stage of METHODOLOGY_WORKFLOW_STAGES) {
        if (
          stage.title.toLocaleLowerCase('tr').includes(q) ||
          stage.summary.toLocaleLowerCase('tr').includes(q) ||
          stage.phase.toLocaleLowerCase('tr').includes(q) ||
          'iş akışı'.includes(q) ||
          'metodoloji'.includes(q) ||
          'çalışma rehberi'.includes(q)
        ) {
          hits.push({
            id: `wf-${stage.id}`,
            category: 'Metodoloji Rehberi',
            title: `Aşama ${stage.stepNumber} · ${stage.title}`,
            subtitle: stage.summary,
            onSelect: () => {
              onNavigateSection('usul');
              onClose();
            },
          });
        }
      }

      for (const p of USUL_METHODOLOGY_PRINCIPLES) {
        if (
          p.title.toLocaleLowerCase('tr').includes(q) ||
          p.definition.toLocaleLowerCase('tr').includes(q) ||
          p.group.toLocaleLowerCase('tr').includes(q) ||
          p.code.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `mp-${p.id}`,
            category: 'Metodoloji Rehberi',
            title: `${p.code} · ${p.title}`,
            subtitle: p.definition,
            onSelect: () => {
              onNavigateSection('usul');
              onClose();
            },
          });
        }
      }

      for (const u of USUL_SOURCES) {
        if (
          u.name.toLocaleLowerCase('tr').includes(q) ||
          u.shortDefinition.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `u-${u.id}`,
            category: 'Usûl Delili',
            title: u.name,
            subtitle: u.shortDefinition,
            onSelect: () => {
              onNavigateSection('usul');
              onClose();
            },
          });
        }
      }

      for (const w of CLASSICAL_WORKS) {
        const sourceCat = resolveSourceCategory(w);
        if (
          w.title.toLocaleLowerCase('tr').includes(q) ||
          w.author.toLocaleLowerCase('tr').includes(q) ||
          w.madhhab.toLocaleLowerCase('tr').includes(q) ||
          w.era.toLocaleLowerCase('tr').includes(q) ||
          sourceCat.toLocaleLowerCase('tr').includes(q) ||
          (w.subCategory?.toLocaleLowerCase('tr').includes(q) ?? false) ||
          w.topics.some((t) => t.toLocaleLowerCase('tr').includes(q))
        ) {
          const dateLabel =
            w.deathHijri && w.deathMiladi
              ? `ö. ${w.deathHijri}/${w.deathMiladi}`
              : w.deathMiladi
                ? `ö. ${w.deathMiladi}`
                : w.publicationYear
                  ? `İlk neşir: ${w.publicationYear}`
                  : w.centuryHijri;
          hits.push({
            id: `w-${w.id}`,
            category: 'Kütüphane Eseri',
            title: `${w.title} — ${w.author}`,
            subtitle: `${sourceCat} · ${w.madhhab} · ${w.genre} · ${dateLabel}`,
            onSelect: () => {
              onNavigateSection('kaynaklar');
              onClose();
            },
          });
        }
      }

      for (const s of SAHABE_PROFILES) {
        if (
          s.name.toLocaleLowerCase('tr').includes(q) ||
          s.region.toLocaleLowerCase('tr').includes(q) ||
          s.epithet.toLocaleLowerCase('tr').includes(q) ||
          'sahabe'.includes(q) ||
          'sahâbe'.includes(q)
        ) {
          hits.push({
            id: `shb-profile-${s.id}`,
            category: 'Sahâbe Görüşü',
            title: `${s.name} (${s.region} · ${s.deathHijri})`,
            subtitle: s.epithet,
            onSelect: () => {
              if (onSelectSahabeOpinion) {
                onSelectSahabeOpinion(s.id);
              } else {
                onNavigateSection('sahabe');
              }
              onClose();
            },
          });
        }
        for (const op of s.opinions) {
          if (
            op.title.toLocaleLowerCase('tr').includes(q) ||
            op.code.toLocaleLowerCase('tr').includes(q) ||
            op.ruling.toLocaleLowerCase('tr').includes(q) ||
            op.evidenceAndMethod.toLocaleLowerCase('tr').includes(q)
          ) {
            hits.push({
              id: `shb-op-${op.id}`,
              category: 'Sahâbe Görüşü',
              title: `${op.code} · ${s.name}: ${op.title}`,
              subtitle: `${op.domain} · ${op.reception}`,
              onSelect: () => {
                if (onSelectSahabeOpinion) {
                  onSelectSahabeOpinion(s.id, op.id);
                } else {
                  onNavigateSection('sahabe');
                }
                onClose();
              },
            });
          }
        }
      }

      if (
        'tâbiûn'.includes(q) ||
        'tabiin'.includes(q) ||
        'tabiun'.includes(q) ||
        'fukahâ-i seb‘a'.includes(q) ||
        'fukaha-i seba'.includes(q) ||
        'yedi fakih'.includes(q)
      ) {
        hits.push({
          id: 'tabiin-section-shortcut',
          category: 'Tâbiûn Görüşü',
          title: 'Tâbiûn Fıkhı ve İlim Ekolleri (Fukahâ-i Seb‘a · 10 Tâbiî · 40 Görüş)',
          subtitle:
            'Medîne, Kûfe, Mekke, Basra ve Yemen tâbiî fakihleri, ihtilafları ve mürsel usûlü.',
          onSelect: () => {
            onNavigateSection('tabiin');
            onClose();
          },
        });
      }

      for (const t of TABIIN_PROFILES) {
        for (const op of t.opinions) {
          if (
            t.name.toLocaleLowerCase('tr').includes(q) ||
            t.fullName.toLocaleLowerCase('tr').includes(q) ||
            t.region.toLocaleLowerCase('tr').includes(q) ||
            op.title.toLocaleLowerCase('tr').includes(q) ||
            op.code.toLocaleLowerCase('tr').includes(q) ||
            op.ruling.toLocaleLowerCase('tr').includes(q) ||
            op.classicalSource.toLocaleLowerCase('tr').includes(q)
          ) {
            hits.push({
              id: `tbn-${op.id}`,
              category: 'Tâbiûn Görüşü',
              title: `${op.code} · ${t.name} — ${op.title}`,
              subtitle: `${t.region} · ${op.domain} · ${op.reception}`,
              onSelect: () => {
                if (onSelectTabiinOpinion) {
                  onSelectTabiinOpinion(t.id, op.id);
                } else {
                  onNavigateSection('tabiin');
                }
                onClose();
              },
            });
          }
        }
      }

      for (const td of TABIIN_DEBATES) {
        if (
          td.title.toLocaleLowerCase('tr').includes(q) ||
          td.code.toLocaleLowerCase('tr').includes(q) ||
          td.sideA.scholars.toLocaleLowerCase('tr').includes(q) ||
          td.sideB.scholars.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `tdb-${td.id}`,
            category: 'Tâbiûn Görüşü',
            title: `${td.code} · Tâbiûn İhtilafı — ${td.title}`,
            subtitle: `${td.sideA.regionLabel} vs. ${td.sideB.regionLabel}`,
            onSelect: () => {
              onNavigateSection('tabiin');
              onClose();
            },
          });
        }
      }

      for (const g of SCHOLARLY_GLOSSARY) {
        if (
          g.term.toLocaleLowerCase('tr').includes(q) ||
          g.definition.toLocaleLowerCase('tr').includes(q) ||
          g.root.toLocaleLowerCase('tr').includes(q)
        ) {
          hits.push({
            id: `g-${g.id}`,
            category: 'Istılah',
            title: `${g.term} (${g.root})`,
            subtitle: g.definition,
            onSelect: () => {
              if (onOpenTerimlerSozlugu) {
                onOpenTerimlerSozlugu(g.id);
              } else {
                onNavigateSection('kaynaklar');
              }
              onClose();
            },
          });
        }
      }
    }

    return hits.slice(0, 12);
  }, [
    query,
    onClose,
    onNavigateSection,
    onOpenIstisareMode,
    onOpenMezhepKarsilastir,
    onOpenIhtilafHaritasi,
    onOpenKavramHaritasi,
    onOpenHijriConverter,
    onOpenLibrarySchema,
    onOpenTerimlerSozlugu,
    onOpenComparativeFramework,
    onOpenContemporaryModel,
    onOpenDigitalMethodology,
    onOpenUsulQuiz,
    onSelectIntraDispute,
    onSelectKaide,
    onSelectMesele,
    onSelectFuruatKitab,
    onSelectScholarOpinion,
    onSelectSahabeOpinion,
    onSelectTabiinOpinion,
  ]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Külliye içinde hızlı arama"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#1C1917]/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F9F7F2] border border-[#D6CEBE] rounded-md shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-[#E3DDD1]">
          <Search className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mesele, Mecelle maddesi, usûl delili, müellif veya ıstılah arayın..."
            className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Aramayı kapat"
            className="p-1.5 text-[#78716C] hover:text-[#1C1917] rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E3DDD1]">
          {results.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#57534E]">
              “{query}” için arşivde eşleşen kayıt bulunamadı.
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={hit.onSelect}
                className="w-full text-left px-5 py-3.5 hover:bg-white transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium text-[#14532D] mb-0.5">
                    {hit.category}
                  </span>
                  <span className="block text-sm font-semibold text-[#1C1917] truncate">
                    {hit.title}
                  </span>
                  <span className="block text-xs text-[#57534E] truncate mt-0.5">
                    {hit.subtitle}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#78716C] shrink-0" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#F1EDE4] border-t border-[#E3DDD1] flex items-center justify-between text-[11px] text-[#57534E]">
          <span>Tüm arşivde eşzamanlı çapraz arama</span>
          <span className="font-mono">ESC ile kapat</span>
        </div>
      </div>
    </div>
  );
}
