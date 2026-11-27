import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, Ticket, X } from 'lucide-react';
import { MatchScore, ModalityDetail, ModalityGroup } from '../types/sports';

interface TopHeaderProps {
  matches: MatchScore[];
  modalities: ModalityDetail[];
  betCount: number;
  onOpenBetSlip: () => void;
  onOpenSearch: () => void;
  onSelectMatchCompetition: (competitionId: string) => void;
  onSelectModality: (modalityId: string) => void;
}

const NAV_LINKS = [
  { href: '#ultima-hora', label: 'Última Hora' },
  { href: '#reportagens', label: 'Reportagens' },
  { href: '#ao-vivo', label: 'Ao Vivo' },
  { href: '#estatisticas', label: 'Estatísticas' },
  { href: '#prognosticos', label: 'Prognósticos' },
  { href: '#quiz', label: 'Quiz' },
];

const MODALITY_GROUPS: ModalityGroup[] = [
  'Coletivas',
  'Individuais',
  'Motor e Mar',
];

export function TopHeader({
  matches,
  modalities,
  betCount,
  onOpenBetSlip,
  onOpenSearch,
  onSelectMatchCompetition,
  onSelectModality,
}: TopHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalitiesDropdownOpen, setModalitiesDropdownOpen] = useState(false);
  const [mobileModalitiesOpen, setMobileModalitiesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setModalitiesDropdownOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setModalitiesDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleQuickScoreClick = (competitionId: string) => {
    onSelectMatchCompetition(competitionId);
    const el = document.getElementById('ao-vivo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePickModality = (modalityId: string) => {
    onSelectModality(modalityId);
    setModalitiesDropdownOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById('modalidades');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderTickerButton = (match: MatchScore, keyPrefix: string) => {
    const isLive = match.status === 'live';
    return (
      <button
        key={`${keyPrefix}-${match.id}`}
        type="button"
        onClick={() => handleQuickScoreClick(match.competitionId)}
        className="inline-flex items-center gap-2.5 px-3 min-h-[34px] rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
        aria-label={`${match.homeTeam} ${match.homeScore ?? '-'} contra ${match.awayTeam} ${match.awayScore ?? '-'}, ${isLive ? `Ao vivo ${match.minuteOrTime}` : match.minuteOrTime}`}
      >
        <span className="text-[11px] font-semibold text-slate-400">
          {match.competitionShort}
        </span>
        <span className="font-semibold text-[#F8FAFC] tabular-nums">
          {match.homeShort}{' '}
          {match.homeScore !== null ? (
            <span className="text-[#F8FAFC]">
              {match.homeScore}-{match.awayScore}
            </span>
          ) : (
            <span className="text-slate-400">vs</span>
          )}{' '}
          {match.awayShort}
        </span>
        {isLive ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F8FAFC] tabular-nums">
            <span
              className="w-2 h-2 rounded-full bg-[#F00600] live-pulse-dot"
              aria-hidden="true"
            />
            <span className="px-1.5 py-0.5 rounded bg-[#F00600] text-white text-[10px] font-extrabold tracking-wide">
              AO VIVO
            </span>
            <span>{match.minuteOrTime}</span>
          </span>
        ) : (
          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
            {match.minuteOrTime}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800">
        {/* Main Navigation Row */}
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-12 md:h-14 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Brand Wordmark + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 text-[#F8FAFC] hover:text-[#10B981] rounded-lg transition-colors duration-200"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
            <a
              href="#ultima-hora"
              className="font-display text-2xl md:text-[26px] font-extrabold uppercase tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              TRIBUNA <span className="text-[#10B981]">90</span>
            </a>
          </div>

          {/* Zone 2: Clean Desktop Navigation Links + Modalidades Subcategory Dropdown */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-3 lg:gap-5 text-xs lg:text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 hover:text-[#F8FAFC] hover:underline decoration-[#10B981] decoration-2 underline-offset-8 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}

            {/* Modalidades Sub-menu */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={modalitiesDropdownOpen}
                aria-haspopup="true"
                onClick={() => setModalitiesDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 py-2 text-xs lg:text-sm font-medium text-slate-200 hover:text-[#10B981] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Modalidades</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    modalitiesDropdownOpen ? 'rotate-180 text-[#10B981]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {modalitiesDropdownOpen && (
                <div
                  role="menu"
                  aria-label="Subcategorias de modalidades"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[540px] max-w-[90vw] rounded-xl bg-[#0F172A] border border-slate-700 shadow-2xl p-5 z-50"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                    <span className="font-display text-lg font-extrabold uppercase tracking-wide text-[#F8FAFC]">
                      Subcategorias de Modalidades
                    </span>
                    <a
                      href="#modalidades"
                      onClick={() => setModalitiesDropdownOpen(false)}
                      className="text-xs font-semibold text-[#10B981] hover:underline"
                    >
                      Ver secção completa
                    </a>
                  </div>

                  <div className="grid grid-cols-3 gap-5">
                    {MODALITY_GROUPS.map((group) => (
                      <div key={group}>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] mb-2">
                          {group}
                        </p>
                        <ul className="space-y-1">
                          {modalities
                            .filter((m) => m.group === group)
                            .map((mod) => (
                              <li key={mod.id}>
                                <button
                                  type="button"
                                  role="menuitem"
                                  onClick={() => handlePickModality(mod.id)}
                                  className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-[#10B981] transition-colors cursor-pointer"
                                >
                                  {mod.name}
                                </button>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 hover:text-[#F8FAFC] hover:underline decoration-[#10B981] decoration-2 underline-offset-8 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Search + Primary Boletim Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Pesquisar no portal"
              className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-2.5 lg:px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-[#10B981] text-[#F8FAFC] text-xs lg:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline">Pesquisar</span>
            </button>

            <button
              type="button"
              onClick={onOpenBetSlip}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs lg:text-sm font-bold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Boletim</span>
              <span className="tabular-nums font-bold">({betCount})</span>
            </button>
          </div>
        </div>

        {/* Moving Quick Scores Marquee Carousel */}
        <div
          aria-label="Resultados rápidos em movimento"
          className="border-t border-slate-800/90 bg-slate-950/80 ticker-marquee-container overflow-hidden"
        >
          <div className="h-10 md:h-11 flex items-center overflow-x-auto md:overflow-hidden scrollbar-thin">
            <div className="ticker-marquee-track items-center gap-3 px-4">
              {matches.map((match) => renderTickerButton(match, 'primary'))}
              <div className="flex items-center gap-3" aria-hidden="true">
                {matches.map((match) => renderTickerButton(match, 'dup'))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Lateral Hamburger Drawer (< 768px) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação lateral"
        >
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-76 max-w-[85vw] bg-[#0F172A] border-r border-slate-800 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-800">
                <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F8FAFC]">
                  TRIBUNA <span className="text-[#10B981]">90</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-300 hover:text-[#F8FAFC] hover:bg-slate-800 transition-colors duration-200"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="mt-5 w-full flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg bg-slate-900 border border-slate-800 text-sm font-medium text-slate-200 hover:border-[#10B981] cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>Pesquisar no portal...</span>
              </button>

              <nav aria-label="Secções do portal" className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-slate-200 hover:text-[#10B981] hover:bg-slate-800/70 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}

                {/* Expandable Modalidades Subcategories */}
                <div className="mt-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    aria-expanded={mobileModalitiesOpen}
                    onClick={() => setMobileModalitiesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-lg text-base font-semibold text-[#10B981] hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <span>Modalidades</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileModalitiesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {mobileModalitiesOpen && (
                    <div className="mt-2 grid grid-cols-2 gap-1.5 px-1">
                      {modalities.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => handlePickModality(mod.id)}
                          className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-left text-xs font-medium text-slate-200 hover:border-[#10B981] hover:text-[#10B981] truncate cursor-pointer"
                        >
                          {mod.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBetSlip();
                }}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-bold transition-colors duration-200 cursor-pointer"
              >
                <Ticket className="w-4 h-4" aria-hidden="true" />
                <span>Abrir Boletim ({betCount})</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
