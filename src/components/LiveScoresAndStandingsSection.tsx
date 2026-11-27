import { useState } from 'react';
import { Activity, MapPin, Timer, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CompetitionStandings,
  FormResult,
  MatchScore,
  MatchStatus,
} from '../types/sports';

interface LiveScoresAndStandingsSectionProps {
  matches: MatchScore[];
  standingsList: CompetitionStandings[];
  activeCompetitionId: string;
  onChangeCompetition: (id: string) => void;
}

type StatusFilter = 'all' | MatchStatus;

function formBadgeClass(result: FormResult): string {
  if (result === 'V') return 'bg-[#10B981]/20 text-[#34D399] border-[#10B981]/40';
  if (result === 'E') return 'bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]/40';
  return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
}

function zoneTextMarker(zone: 'champions' | 'europa' | 'relegation' | 'neutral'): string {
  if (zone === 'champions') return 'bg-[#10B981] text-[#0F172A]';
  if (zone === 'europa') return 'bg-[#F59E0B] text-[#0F172A]';
  if (zone === 'relegation') return 'bg-rose-500 text-white';
  return 'bg-slate-800 text-slate-300';
}

export function LiveScoresAndStandingsSection({
  matches,
  standingsList,
  activeCompetitionId,
  onChangeCompetition,
}: LiveScoresAndStandingsSectionProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filteredMatches = matches.filter((m) =>
    statusFilter === 'all' ? true : m.status === statusFilter
  );

  const activeStandings =
    standingsList.find((s) => s.id === activeCompetitionId) ?? standingsList[0];

  return (
    <section
      id="ao-vivo"
      aria-labelledby="heading-ao-vivo"
      className="py-16 bg-[#0F172A] text-[#F8FAFC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-1">
              Marcadores em tempo real e tabelas oficiais
            </p>
            <h2
              id="heading-ao-vivo"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Resultados e Classificações ao Vivo
            </h2>
          </div>

          {/* Match Status Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filtrar jogos por estado"
            className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'live', label: 'Ao Vivo' },
                { id: 'finished', label: 'Terminados' },
                { id: 'upcoming', label: 'Agendados' },
              ] as { id: StatusFilter; label: string }[]
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#0F172A]'
                      : 'text-slate-300 hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live & Recent Match Cards with Subtle Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredMatches.map((match) => {
            const isLive = match.status === 'live';
            return (
              <article
                key={match.id}
                className="rounded-xl bg-slate-900/70 backdrop-blur-md border border-slate-800/90 p-5 flex flex-col justify-between transition-colors duration-200 hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/80 mb-4">
                    <span className="text-xs font-medium text-slate-400 truncate">
                      {match.competitionLabel}
                    </span>
                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F8FAFC] tabular-nums shrink-0">
                        <span
                          className="w-2 h-2 rounded-full bg-[#F00600] live-pulse-dot"
                          aria-hidden="true"
                        />
                        <span className="px-2 py-0.5 rounded bg-[#F00600] text-white text-[10px] font-extrabold tracking-wide">
                          AO VIVO
                        </span>
                        <span>{match.minuteOrTime}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                        <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                        {match.status === 'finished' ? 'Terminado' : match.minuteOrTime}
                      </span>
                    )}
                  </div>

                  {/* Teams & Scoreboard */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-base font-bold text-[#F8FAFC]">
                        {match.homeTeam}
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#F8FAFC] tabular-nums">
                        {match.homeScore !== null ? match.homeScore : '–'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-base font-bold text-[#F8FAFC]">
                        {match.awayTeam}
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#F8FAFC] tabular-nums">
                        {match.awayScore !== null ? match.awayScore : '–'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
                  {match.possessionHome !== undefined && match.xgHome !== undefined && (
                    <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                      <span>
                        Posse: {match.possessionHome}% – {100 - match.possessionHome}%
                      </span>
                      <span>
                        xG: {match.xgHome.toFixed(2)} – {match.xgAway?.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Activity className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                      <span className="truncate">{match.lastEvent}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 text-slate-500">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span className="hidden sm:inline">{match.venue.split(' ').slice(-1)[0]}</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>

        {/* Interactive Standings Table with Competition Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="rounded-xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 pb-5 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-[22px] sm:text-[26px] font-bold uppercase leading-none text-[#F8FAFC]">
                  Classificação Geral — {activeStandings.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{activeStandings.season}</p>
              </div>
            </div>

            {/* Competition Tabs */}
            <div
              role="tablist"
              aria-label="Selecionar competição para classificação"
              className="flex md:flex-wrap items-center gap-1.5 p-1.5 bg-[#0F172A] rounded-lg border border-slate-800 overflow-x-auto scrollbar-thin max-w-full"
            >
              {standingsList.map((comp) => {
                const active = comp.id === activeStandings.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeCompetition(comp.id)}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#10B981] text-[#0F172A]'
                        : 'text-slate-300 hover:text-[#F8FAFC] hover:bg-slate-800/60'
                    }`}
                  >
                    {comp.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontally Scrollable Table Below 768px */}
          <div className="mt-4 overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[680px] text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th scope="col" className="py-3 px-2 w-12">Pos</th>
                  <th scope="col" className="py-3 px-2">Equipa</th>
                  <th scope="col" className="py-3 px-2 text-right">J</th>
                  <th scope="col" className="py-3 px-2 text-right">V</th>
                  <th scope="col" className="py-3 px-2 text-right">E</th>
                  <th scope="col" className="py-3 px-2 text-right">D</th>
                  <th scope="col" className="py-3 px-2 text-right">GM:GS</th>
                  <th scope="col" className="py-3 px-2 text-right">DG</th>
                  <th scope="col" className="py-3 px-2 text-right">PTS</th>
                  <th scope="col" className="py-3 px-2 text-right">Forma</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 tabular-nums">
                {activeStandings.rows.map((row) => (
                  <tr
                    key={row.team}
                    className="hover:bg-slate-800/40 transition-colors duration-150"
                  >
                    <td className="py-3 px-2">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-md text-xs font-bold ${zoneTextMarker(
                          row.zone
                        )}`}
                      >
                        {row.position}
                      </span>
                    </td>
                    <td className="py-3 px-2 font-semibold text-[#F8FAFC]">
                      {row.team}
                    </td>
                    <td className="py-3 px-2 text-right text-slate-300">{row.played}</td>
                    <td className="py-3 px-2 text-right text-slate-300">{row.won}</td>
                    <td className="py-3 px-2 text-right text-slate-300">{row.drawn}</td>
                    <td className="py-3 px-2 text-right text-slate-300">{row.lost}</td>
                    <td className="py-3 px-2 text-right text-slate-300">
                      {row.goalsFor}:{row.goalsAgainst}
                    </td>
                    <td
                      className={`py-3 px-2 text-right font-medium ${
                        row.goalDiff > 0
                          ? 'text-[#10B981]'
                          : row.goalDiff < 0
                            ? 'text-rose-400'
                            : 'text-slate-300'
                      }`}
                    >
                      {row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#F8FAFC]">
                      {row.points}
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        {row.form.map((res, idx) => (
                          <span
                            key={`${row.team}-${idx}`}
                            title={
                              res === 'V' ? 'Vitória' : res === 'E' ? 'Empate' : 'Derrota'
                            }
                            className={`inline-flex items-center justify-center w-5 h-5 rounded text-[11px] font-bold border ${formBadgeClass(
                              res
                            )}`}
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Explicit Accessible Zone Legend */}
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center gap-5 text-xs text-slate-400">
            {activeStandings.legends.map((leg) => (
              <div key={leg.label} className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-sm inline-block ${
                    leg.zone === 'champions'
                      ? 'bg-[#10B981]'
                      : leg.zone === 'europa'
                        ? 'bg-[#F59E0B]'
                        : 'bg-rose-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{leg.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
