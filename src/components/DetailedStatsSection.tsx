import { useState } from 'react';
import { ArrowUpDown, BarChart3, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { StatCategoryData } from '../types/sports';

interface DetailedStatsSectionProps {
  statsByCompetition: StatCategoryData[];
}

type SortField = 'primaryMetric' | 'secondaryMetric' | 'expectedMetric' | 'efficiencyPct';

export function DetailedStatsSection({
  statsByCompetition,
}: DetailedStatsSectionProps) {
  const [activeTabId, setActiveTabId] = useState(statsByCompetition[0].id);
  const [sortField, setSortField] = useState<SortField>('primaryMetric');
  const [sortAsc, setSortAsc] = useState(false);

  const activeData =
    statsByCompetition.find((c) => c.id === activeTabId) ?? statsByCompetition[0];

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedPlayers = [...activeData.players].sort((a, b) => {
    const diff = a[sortField] - b[sortField];
    return sortAsc ? diff : -diff;
  });

  return (
    <section
      id="estatisticas"
      aria-labelledby="heading-estatisticas"
      className="py-16 bg-[#0F172A] border-t border-slate-800/80 text-[#F8FAFC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-5 pb-6 border-b border-slate-800 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-1">
              Rendimento individual e métricas avançadas
            </p>
            <h2
              id="heading-estatisticas"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Estatísticas Detalhadas
            </h2>
          </div>

          {/* Competition Tabs */}
          <div
            role="tablist"
            aria-label="Selecionar competição para estatísticas"
            className="flex md:flex-wrap items-center gap-1.5 p-1.5 bg-slate-900 rounded-lg border border-slate-800 overflow-x-auto scrollbar-thin max-w-full"
          >
            {statsByCompetition.map((comp) => {
              const active = comp.id === activeData.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(comp.id)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#0F172A]'
                      : 'text-slate-300 hover:text-[#F8FAFC] hover:bg-slate-800/60'
                  }`}
                >
                  {comp.competitionName}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Split: Player Data Table (7 cols) + Team Comparative Charts (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Sortable Players Table */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 rounded-xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="font-display text-[22px] font-bold uppercase text-[#F8FAFC]">
                  Líderes Estatísticos — {activeData.competitionName}
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Clique nos cabeçalhos para ordenar
              </span>
            </div>

            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full min-w-[540px] text-left border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th scope="col" className="py-3 px-2">#</th>
                    <th scope="col" className="py-3 px-2">Atleta</th>
                    <th scope="col" className="py-3 px-2 text-right">J</th>
                    <th scope="col" className="py-3 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort('primaryMetric')}
                        className="inline-flex items-center gap-1 min-h-[36px] hover:text-[#10B981] cursor-pointer"
                      >
                        <span>{activeData.primaryLabel}</span>
                        <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort('secondaryMetric')}
                        className="inline-flex items-center gap-1 min-h-[36px] hover:text-[#10B981] cursor-pointer"
                      >
                        <span>{activeData.secondaryLabel}</span>
                        <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort('expectedMetric')}
                        className="inline-flex items-center gap-1 min-h-[36px] hover:text-[#10B981] cursor-pointer"
                      >
                        <span>{activeData.expectedLabel}</span>
                        <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort('efficiencyPct')}
                        className="inline-flex items-center gap-1 min-h-[36px] hover:text-[#10B981] cursor-pointer"
                      >
                        <span>Índice</span>
                        <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 tabular-nums">
                  {sortedPlayers.map((player, idx) => (
                    <tr
                      key={player.id}
                      className="hover:bg-slate-800/40 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-2 text-slate-400 font-semibold">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="font-semibold text-[#F8FAFC]">
                          {player.player}
                        </div>
                        <div className="text-xs text-slate-400">
                          {player.team} · {player.position}
                        </div>
                      </td>
                      <td className="py-3.5 px-2 text-right text-slate-300">
                        {player.matches}
                      </td>
                      <td className="py-3.5 px-2 text-right font-bold text-[#10B981]">
                        {player.primaryMetric}
                      </td>
                      <td className="py-3.5 px-2 text-right text-slate-200">
                        {player.secondaryMetric}
                      </td>
                      <td className="py-3.5 px-2 text-right text-slate-300">
                        {player.expectedMetric}
                      </td>
                      <td className="py-3.5 px-2 text-right font-semibold text-[#F8FAFC]">
                        {player.efficiencyPct}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Right: Visual Team Efficiency Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5 rounded-xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 pb-4 border-b border-slate-800 mb-5">
                <TrendingUp className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="font-display text-[22px] font-bold uppercase text-[#F8FAFC]">
                  Índices Coletivos de Rendimento
                </h3>
              </div>

              <div className="space-y-5">
                {activeData.teamBars.map((bar) => {
                  const pct = Math.min(100, Math.round((bar.value / bar.maxValue) * 100));
                  return (
                    <div key={bar.id}>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <div>
                          <span className="text-sm font-bold text-[#F8FAFC]">
                            {bar.team}
                          </span>
                          <span className="block text-xs text-slate-400">
                            {bar.metricLabel}
                          </span>
                        </div>
                        <div className="text-right tabular-nums shrink-0">
                          <span className="text-sm font-bold text-[#10B981]">
                            {bar.value} {bar.unit}
                          </span>
                          <span className="block text-[11px] text-slate-400">
                            {bar.delta}
                          </span>
                        </div>
                      </div>

                      <div
                        className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${bar.team}: ${bar.metricLabel} ${bar.value} ${bar.unit}`}
                      >
                        <div
                          className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400">
              Dados normalizados por 90 minutos / 100 posses de bola na presente época desportiva.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
