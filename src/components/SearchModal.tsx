import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Compass,
  Newspaper,
  Search,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import {
  ArticleItem,
  CompetitionStandings,
  MatchScore,
  ModalityDetail,
  PredictionMatch,
  StatCategoryData,
} from '../types/sports';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: ArticleItem[];
  matches: MatchScore[];
  standings: CompetitionStandings[];
  stats: StatCategoryData[];
  predictions: PredictionMatch[];
  modalities: ModalityDetail[];
  onOpenArticle: (article: ArticleItem) => void;
  onJumpToCompetition: (competitionId: string) => void;
  onJumpToModality: (modalityId: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

type SearchFilter =
  | 'all'
  | 'modalities'
  | 'articles'
  | 'matches'
  | 'standings'
  | 'stats'
  | 'predictions';

const QUICK_TERMS = [
  'Futsal',
  'Andebol',
  'Hóquei em Patins',
  'Surf',
  'Sporting CP',
  'Champions',
];

export function SearchModal({
  isOpen,
  onClose,
  articles,
  matches,
  standings,
  stats,
  predictions,
  modalities,
  onOpenArticle,
  onJumpToCompetition,
  onJumpToModality,
  onJumpToSection,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SearchFilter>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    const matchText = (text: string) =>
      !normalized || text.toLowerCase().includes(normalized);

    const matchedModalities = modalities.filter(
      (m) =>
        matchText(m.name) ||
        matchText(m.group) ||
        matchText(m.mainCompetition) ||
        matchText(m.headline)
    );

    const matchedArticles = articles.filter(
      (a) =>
        matchText(a.title) ||
        matchText(a.subtitle) ||
        matchText(a.category) ||
        matchText(a.competition) ||
        matchText(a.author)
    );

    const matchedMatches = matches.filter(
      (m) =>
        matchText(m.homeTeam) ||
        matchText(m.awayTeam) ||
        matchText(m.competitionLabel) ||
        matchText(m.venue)
    );

    const matchedTeams: { team: string; competitionId: string; competitionName: string; position: number; points: number }[] = [];
    standings.forEach((comp) => {
      comp.rows.forEach((row) => {
        if (matchText(row.team) || matchText(comp.name)) {
          matchedTeams.push({
            team: row.team,
            competitionId: comp.id,
            competitionName: comp.name,
            position: row.position,
            points: row.points,
          });
        }
      });
    });

    const matchedPlayers: { id: string; player: string; team: string; competitionName: string; metricLabel: string; value: number }[] = [];
    stats.forEach((cat) => {
      cat.players.forEach((p) => {
        if (matchText(p.player) || matchText(p.team) || matchText(cat.competitionName)) {
          matchedPlayers.push({
            id: p.id,
            player: p.player,
            team: p.team,
            competitionName: cat.competitionName,
            metricLabel: cat.primaryLabel,
            value: p.primaryMetric,
          });
        }
      });
    });

    const matchedPredictions = predictions.filter(
      (p) =>
        matchText(p.homeTeam) ||
        matchText(p.awayTeam) ||
        matchText(p.competition) ||
        matchText(p.analystTip)
    );

    return {
      modalities: matchedModalities,
      articles: matchedArticles,
      matches: matchedMatches,
      teams: matchedTeams,
      players: matchedPlayers,
      predictions: matchedPredictions,
    };
  }, [articles, matches, standings, stats, predictions, modalities, normalized]);

  if (!isOpen) return null;

  const showModalities = filter === 'all' || filter === 'modalities';
  const showArticles = filter === 'all' || filter === 'articles';
  const showMatches = filter === 'all' || filter === 'matches';
  const showStandings = filter === 'all' || filter === 'standings';
  const showStats = filter === 'all' || filter === 'stats';
  const showPredictions = filter === 'all' || filter === 'predictions';

  const totalCount =
    (showModalities ? results.modalities.length : 0) +
    (showArticles ? results.articles.length : 0) +
    (showMatches ? results.matches.length : 0) +
    (showStandings ? results.teams.length : 0) +
    (showStats ? results.players.length : 0) +
    (showPredictions ? results.predictions.length : 0);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6 flex justify-center items-start"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar no portal Tribuna 90"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl mt-4 sm:mt-10 rounded-xl bg-[#0F172A] border border-slate-800 shadow-2xl overflow-hidden text-[#F8FAFC]"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-900/70">
          <Search className="w-5 h-5 text-[#10B981] shrink-0" aria-hidden="true" />
          <label htmlFor="portal-search-input" className="sr-only">
            Pesquisar notícias, jogos, equipas, atletas ou prognósticos
          </label>
          <input
            ref={inputRef}
            id="portal-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar notícias, equipas, jogos, atletas ou prognósticos..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none min-h-[44px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-[44px] px-2.5 text-xs font-semibold text-slate-400 hover:text-[#F8FAFC] cursor-pointer"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pesquisa"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-300 hover:text-[#F8FAFC] hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
          {(
            [
              { id: 'all', label: 'Tudo' },
              { id: 'modalities', label: 'Modalidades' },
              { id: 'articles', label: 'Notícias' },
              { id: 'matches', label: 'Jogos' },
              { id: 'standings', label: 'Classificações' },
              { id: 'stats', label: 'Atletas' },
              { id: 'predictions', label: 'Prognósticos' },
            ] as { id: SearchFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#10B981] text-[#0F172A]'
                    : 'bg-slate-900 text-slate-300 hover:text-[#F8FAFC] border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Quick Suggestions when query is empty */}
        {!normalized && (
          <div className="px-4 sm:px-6 py-3 border-b border-slate-800/80 bg-slate-900/40 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 mr-1">
              Sugestões rápidas:
            </span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="min-h-[36px] px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results Body */}
        <div className="max-h-[62vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          {totalCount === 0 ? (
            <div className="py-12 text-center">
              <p className="text-base font-semibold text-slate-200">
                Sem resultados para “{query}”
              </p>
              <p className="text-sm text-slate-400 mt-1.5">
                Experimente pesquisar por uma competição, clube, modalidade ou atleta.
              </p>
            </div>
          ) : (
            <>
              {/* Modalities */}
              {showModalities && results.modalities.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-3">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Modalidades ({results.modalities.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.modalities.slice(0, 6).map((mod) => (
                      <li key={mod.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToModality(mod.id);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-400">
                              {mod.group} · {mod.mainCompetition}
                            </p>
                            <p className="text-sm font-bold text-[#F8FAFC] truncate">
                              {mod.name} — {mod.headline}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Articles & Reports */}
              {showArticles && results.articles.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#10B981] mb-3">
                    <Newspaper className="w-4 h-4" aria-hidden="true" />
                    <span>Notícias e Reportagens ({results.articles.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.articles.slice(0, 5).map((article) => (
                      <li key={article.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenArticle(article);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-400">
                              {article.category} · {article.competition} · {article.readTimeMinutes} min
                            </p>
                            <p className="text-sm font-bold text-[#F8FAFC] truncate">
                              {article.title}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Live & Recent Matches */}
              {showMatches && results.matches.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F00600] mb-3">
                    <Activity className="w-4 h-4" aria-hidden="true" />
                    <span>Jogos e Marcadores ({results.matches.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.matches.map((match) => (
                      <li key={match.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToCompetition(match.competitionId);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <p className="text-xs text-slate-400">
                              {match.competitionLabel} · {match.venue}
                            </p>
                            <p className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                              {match.homeTeam}{' '}
                              {match.homeScore !== null
                                ? `${match.homeScore} - ${match.awayScore}`
                                : 'vs'}{' '}
                              {match.awayTeam}
                            </p>
                          </div>
                          <span className="text-xs font-bold tabular-nums shrink-0 text-slate-300">
                            {match.status === 'live' ? (
                              <span className="px-2 py-0.5 rounded bg-[#F00600] text-white">
                                AO VIVO {match.minuteOrTime}
                              </span>
                            ) : (
                              match.minuteOrTime
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Standings Teams */}
              {showStandings && results.teams.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#10B981] mb-3">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                    <span>Equipas na Classificação ({results.teams.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.teams.slice(0, 6).map((row) => (
                      <li key={`${row.competitionId}-${row.team}`}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToCompetition(row.competitionId);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#F8FAFC]">
                              {row.team}
                            </p>
                            <p className="text-xs text-slate-400">
                              {row.competitionName}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#10B981] tabular-nums">
                            {row.position}.º lugar · {row.points} pts
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Player Stats */}
              {showStats && results.players.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#10B981] mb-3">
                    <BarChart3 className="w-4 h-4" aria-hidden="true" />
                    <span>Atletas e Estatísticas ({results.players.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.players.slice(0, 6).map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToSection('estatisticas');
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#F8FAFC]">
                              {p.player}
                            </p>
                            <p className="text-xs text-slate-400">
                              {p.team} · {p.competitionName}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#10B981] tabular-nums">
                            {p.value} {p.metricLabel}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Predictions */}
              {showPredictions && results.predictions.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-3">
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                    <span>Prognósticos ({results.predictions.length})</span>
                  </h3>
                  <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                    {results.predictions.map((pred) => (
                      <li key={pred.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToSection('prognosticos');
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#F8FAFC]">
                              {pred.homeTeam} vs {pred.awayTeam}
                            </p>
                            <p className="text-xs text-slate-400">
                              {pred.analystTip}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#F59E0B] shrink-0">
                            {pred.confidence}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
