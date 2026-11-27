import { CheckCircle2, Receipt, Trash2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BetSlipSelection,
  PredictionMatch,
  SimulatedBetRecord,
} from '../types/sports';

interface BettingPredictionsSectionProps {
  predictions: PredictionMatch[];
  selections: BetSlipSelection[];
  stake: number;
  history: SimulatedBetRecord[];
  justSimulated: SimulatedBetRecord | null;
  onToggleOption: (match: PredictionMatch, optionId: string) => void;
  onRemoveSelection: (matchId: string) => void;
  onClearSlip: () => void;
  onChangeStake: (value: number) => void;
  onSimulateBet: () => void;
}

const STAKE_PRESETS = [5, 10, 25, 50];

export function BettingPredictionsSection({
  predictions,
  selections,
  stake,
  history,
  justSimulated,
  onToggleOption,
  onRemoveSelection,
  onClearSlip,
  onChangeStake,
  onSimulateBet,
}: BettingPredictionsSectionProps) {
  const totalOdd =
    selections.length > 0
      ? selections.reduce((acc, item) => acc * item.odd, 1)
      : 0;
  const potentialReturn = totalOdd * stake;

  return (
    <section
      id="prognosticos"
      aria-labelledby="heading-prognosticos"
      className="py-16 bg-[#0F172A] border-t border-slate-800/80 text-[#F8FAFC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-1">
              Análise de valor e simulação editorial
            </p>
            <h2
              id="heading-prognosticos"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Prognósticos e Apostas Desportivas
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Selecione as cotas desejadas para simular o seu boletim combinado
          </p>
        </div>

        {/* 12-Column Split: Predictions (7 cols) + Live Slip Simulator (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Prediction Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {predictions.map((pred, idx) => (
              <motion.article
                key={pred.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.07, ease: 'easeOut' }}
                className="rounded-xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 mb-4">
                  <span className="text-xs font-medium text-slate-400">
                    {pred.competition}
                  </span>
                  <span className="text-xs font-bold text-[#F59E0B]">
                    Confiança: {pred.confidence}
                  </span>
                </div>

                <h3 className="font-display text-[24px] sm:text-[28px] font-extrabold uppercase leading-tight text-[#F8FAFC] mb-2">
                  {pred.homeTeam} vs {pred.awayTeam}
                </h3>

                <p className="text-sm font-semibold text-[#10B981] mb-2 inline-flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Prognóstico da redação: {pred.analystTip}</span>
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {pred.reasoning}
                </p>

                {/* Clickable Odds Buttons */}
                <div
                  className="grid grid-cols-3 gap-3"
                  role="group"
                  aria-label={`Cotas para ${pred.homeTeam} contra ${pred.awayTeam}`}
                >
                  {pred.options.map((opt) => {
                    const isSelected = selections.some(
                      (s) => s.matchId === pred.id && s.optionId === opt.id
                    );
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onToggleOption(pred, opt.id)}
                        className={`min-h-[48px] px-3 py-2.5 rounded-lg border flex flex-col sm:flex-row items-center justify-between gap-1 transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0F172A]'
                            : 'bg-[#0F172A] border-slate-700 text-[#F8FAFC] hover:border-[#F59E0B]'
                        }`}
                      >
                        <span className="text-xs font-semibold truncate max-w-full">
                          {opt.label}
                        </span>
                        <span
                          className={`text-sm font-extrabold tabular-nums ${
                            isSelected ? 'text-[#0F172A]' : 'text-[#F59E0B]'
                          }`}
                        >
                          {opt.odd.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Interactive Betting Slip Simulator */}
          <aside className="lg:col-span-5 rounded-xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
                <h3 className="font-display text-[22px] font-bold uppercase text-[#F8FAFC]">
                  Simulador de Boletim
                </h3>
              </div>
              {selections.length > 0 && (
                <button
                  type="button"
                  onClick={onClearSlip}
                  className="min-h-[44px] px-2.5 text-xs font-semibold text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Limpar tudo
                </button>
              )}
            </div>

            {justSimulated && (
              <div
                role="status"
                className="mt-4 p-3.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 text-sm text-[#F8FAFC] flex items-start gap-2.5"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-[#10B981]">
                    Boletim simulado registado
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5 tabular-nums">
                    {justSimulated.selectionsCount} seleção(ões) · Cota{' '}
                    {justSimulated.totalOdd.toFixed(2)} · Retorno potencial{' '}
                    {justSimulated.potentialReturn.toFixed(2)} €
                  </p>
                </div>
              </div>
            )}

            {selections.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm font-medium text-slate-300">
                  O seu boletim está vazio.
                </p>
                <p className="text-xs text-slate-400 mt-1.5 max-w-xs mx-auto">
                  Clique em qualquer cota nos prognósticos ao lado para calcular o retorno combinado.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <ul className="divide-y divide-slate-800">
                  {selections.map((item) => (
                    <li
                      key={item.matchId}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400 truncate">
                          {item.matchTitle}
                        </p>
                        <p className="text-sm font-bold text-[#F8FAFC]">
                          Escolha: <span className="text-[#F59E0B]">{item.optionLabel}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1 rounded bg-[#0F172A] border border-slate-700 text-sm font-bold text-[#F59E0B] tabular-nums">
                          {item.odd.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveSelection(item.matchId)}
                          aria-label={`Remover seleção de ${item.matchTitle}`}
                          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Stake Input & Presets */}
                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="stake-input"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Valor simulado (€)
                    </label>
                    <input
                      id="stake-input"
                      type="number"
                      min={1}
                      max={1000}
                      value={stake}
                      onChange={(e) => {
                        const parsed = Number(e.target.value);
                        onChangeStake(Number.isFinite(parsed) && parsed > 0 ? parsed : 1);
                      }}
                      className="w-24 min-h-[44px] px-3 rounded-lg bg-[#0F172A] border border-slate-700 text-right text-sm font-bold text-[#F8FAFC] tabular-nums"
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {STAKE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onChangeStake(preset)}
                        className={`min-h-[44px] rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          stake === preset
                            ? 'bg-slate-700 border-slate-500 text-[#F8FAFC]'
                            : 'bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {preset} €
                      </button>
                    ))}
                  </div>
                </div>

                {/* Totals & Simulate CTA */}
                <div className="pt-4 border-t border-slate-800 space-y-2 tabular-nums">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Cota total combinada</span>
                    <span className="font-bold text-[#F8FAFC]">
                      {totalOdd.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-base">
                    <span className="font-semibold text-slate-200">
                      Retorno potencial
                    </span>
                    <span className="font-display text-2xl font-extrabold text-[#F59E0B]">
                      {potentialReturn.toFixed(2)} €
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSimulateBet}
                  className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-extrabold uppercase tracking-wide transition-colors duration-200 cursor-pointer"
                >
                  Simular Boletim ({selections.length})
                </button>
              </div>
            )}

            {/* Simulated History */}
            {history.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  Últimas simulações
                </p>
                <ul className="space-y-2 text-xs text-slate-300 tabular-nums">
                  {history.slice(0, 3).map((rec) => (
                    <li
                      key={rec.id}
                      className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-800/60 last:border-b-0"
                    >
                      <span className="truncate">{rec.summary}</span>
                      <span className="font-bold text-[#10B981] shrink-0">
                        {rec.potentialReturn.toFixed(2)} €
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-5 text-[11px] text-slate-500 leading-relaxed">
              Simulação exclusivamente editorial e informativa, sem dinheiro real. Jogue com moderação.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
