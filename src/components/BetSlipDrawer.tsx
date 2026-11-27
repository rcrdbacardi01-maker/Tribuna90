import { useEffect } from 'react';
import { CheckCircle2, Receipt, Trash2, X } from 'lucide-react';
import { BetSlipSelection, SimulatedBetRecord } from '../types/sports';

interface BetSlipDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selections: BetSlipSelection[];
  stake: number;
  justSimulated: SimulatedBetRecord | null;
  onRemoveSelection: (matchId: string) => void;
  onClearSlip: () => void;
  onChangeStake: (value: number) => void;
  onSimulateBet: () => void;
}

export function BetSlipDrawer({
  isOpen,
  onClose,
  selections,
  stake,
  justSimulated,
  onRemoveSelection,
  onClearSlip,
  onChangeStake,
  onSimulateBet,
}: BetSlipDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalOdd =
    selections.length > 0
      ? selections.reduce((acc, item) => acc * item.odd, 1)
      : 0;
  const potentialReturn = totalOdd * stake;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Boletim de Apostas Simulado"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#0F172A] border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
        <div>
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#F8FAFC]">
                O Meu Boletim
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar boletim"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-300 hover:text-[#F8FAFC] hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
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
                  Simulação concluída
                </p>
                <p className="text-xs text-slate-200 mt-0.5 tabular-nums">
                  Cota {justSimulated.totalOdd.toFixed(2)} · Retorno potencial{' '}
                  {justSimulated.potentialReturn.toFixed(2)} €
                </p>
              </div>
            </div>
          )}

          {selections.length === 0 ? (
            <div className="py-14 text-center">
              <p className="text-base font-semibold text-slate-200">
                Ainda não tem seleções ativas
              </p>
              <p className="text-sm text-slate-400 mt-2">
                Explore os prognósticos da jornada e clique nas cotas em destaque para montar o seu boletim.
              </p>
              <a
                href="#prognosticos"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 mt-5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-bold transition-colors"
              >
                Ver Prognósticos
              </a>
            </div>
          ) : (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {selections.length} Seleção(ões)
                </span>
                <button
                  type="button"
                  onClick={onClearSlip}
                  className="min-h-[44px] px-2 text-xs font-semibold text-slate-400 hover:text-rose-400 cursor-pointer"
                >
                  Limpar boletim
                </button>
              </div>

              <ul className="divide-y divide-slate-800">
                {selections.map((item) => (
                  <li
                    key={item.matchId}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 truncate">
                        {item.matchTitle}
                      </p>
                      <p className="text-sm font-bold text-[#F8FAFC]">
                        {item.optionLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-sm font-bold text-[#F59E0B] tabular-nums">
                        {item.odd.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveSelection(item.matchId)}
                        aria-label={`Remover ${item.matchTitle}`}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {selections.length > 0 && (
          <div className="pt-5 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="drawer-stake-input"
                className="text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Montante simulado (€)
              </label>
              <input
                id="drawer-stake-input"
                type="number"
                min={1}
                max={1000}
                value={stake}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  onChangeStake(Number.isFinite(parsed) && parsed > 0 ? parsed : 1);
                }}
                className="w-24 min-h-[44px] px-3 rounded-lg bg-slate-900 border border-slate-700 text-right text-sm font-bold text-[#F8FAFC] tabular-nums"
              />
            </div>

            <div className="space-y-1.5 tabular-nums">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Cota combinada</span>
                <span className="font-bold text-[#F8FAFC]">{totalOdd.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold text-slate-200">Retorno potencial</span>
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
              Simular Aposta
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
