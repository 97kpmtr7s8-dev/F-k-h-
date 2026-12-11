import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { NavSection } from '../types/fiqh';

interface TopBarProps {
  activeSection: NavSection;
  isIstisareActive?: boolean;
  onSelectSection: (section: NavSection) => void;
  onOpenIstisare: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'meseleler', label: 'Meseleler' },
  { id: 'mukayese', label: 'Mukayese' },
  { id: 'sahabe', label: 'Sahâbe' },
  { id: 'tabiin', label: 'Tâbiûn' },
  { id: 'furuat', label: 'Fürûât' },
  { id: 'miras', label: 'Miras' },
  { id: 'zekat', label: 'Zekât' },
  { id: 'hanimlar', label: 'Hanımlar' },
  { id: 'usul', label: 'Usûl' },
  { id: 'kaideler', label: 'Kaideler' },
  { id: 'kaynaklar', label: 'Kaynaklar' },
  { id: 'defterim', label: 'Defterim' },
];

export function TopBar({
  activeSection,
  isIstisareActive = false,
  onSelectSection,
  onOpenIstisare,
  onOpenSearch,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: NavSection) => {
    onSelectSection(section);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleIstisareNav = () => {
    onOpenIstisare();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E3DDD1]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleNav('meseleler')}
          className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1C1917] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          Mîzân
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden lg:flex items-center gap-2 xl:gap-3 text-xs font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((item, idx) => {
            const active =
              item.id === 'meseleler'
                ? activeSection === 'meseleler' && !isIstisareActive
                : activeSection === item.id;
            return (
              <div key={item.id} className="contents">
                <button
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] ${
                    active
                      ? 'text-[#1C1917] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#14532D] transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
                {idx === 1 && (
                  <button
                    type="button"
                    onClick={handleIstisareNav}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] ${
                      isIstisareActive
                        ? 'text-[#1E3A5F] font-semibold'
                        : 'text-[#57534E] hover:text-[#1E3A5F]'
                    }`}
                  >
                    İstişare
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1E3A5F] transition-opacity duration-150 ${
                        isIstisareActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hızlı Arama</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1917] hover:bg-[#F1EDE4] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobil gezinme"
          className="lg:hidden border-t border-[#E3DDD1] bg-[#F9F7F2] px-5 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item, idx) => {
            const active =
              item.id === 'meseleler'
                ? activeSection === 'meseleler' && !isIstisareActive
                : activeSection === item.id;
            return (
              <div key={item.id} className="contents">
                <button
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-3 py-2.5 text-sm rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                      : 'text-[#57534E] hover:bg-[#F1EDE4]/60 hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
                {idx === 1 && (
                  <button
                    type="button"
                    onClick={handleIstisareNav}
                    className={`text-left px-3 py-2.5 text-sm rounded-md transition-colors cursor-pointer ${
                      isIstisareActive
                        ? 'bg-[#F1EDE4] text-[#1E3A5F] font-semibold'
                        : 'text-[#57534E] hover:bg-[#F1EDE4]/60 hover:text-[#1E3A5F]'
                    }`}
                  >
                    İstişare Modu
                  </button>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}
