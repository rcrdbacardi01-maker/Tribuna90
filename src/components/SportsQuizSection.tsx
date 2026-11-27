import { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { QuizQuestion } from '../types/sports';

interface SportsQuizSectionProps {
  questions: QuizQuestion[];
}

export function SportsQuizSection({ questions }: SportsQuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const progressPct = completed
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100);

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 100);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const maxScore = questions.length * 100;

  return (
    <section
      id="quiz"
      aria-labelledby="heading-quiz"
      className="py-16 bg-[#0F172A] border-t border-slate-800/80 text-[#F8FAFC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-1">
              Desafio interativo da redação
            </p>
            <h2
              id="heading-quiz"
              className="font-display text-[32px] md:text-[48px] font-extrabold uppercase leading-none tracking-tight text-[#F8FAFC]"
            >
              Quiz do Dia
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Ponha à prova a sua cultura desportiva em 5 perguntas rápidas
          </p>
        </div>

        {/* Interactive Quiz Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl mx-auto rounded-xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8"
        >
          {/* Top Bar: Progress & Amber Score */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-200 tabular-nums">
                {completed
                  ? 'Desafio concluído'
                  : `Pergunta ${currentIndex + 1} de ${questions.length}`}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold tabular-nums">
              <span className="text-slate-400">Pontuação:</span>
              <span className="text-[#F59E0B] text-lg font-extrabold">
                {score} / {maxScore} pts
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            className="mt-4 h-2.5 w-full rounded-full bg-slate-800 overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progresso do quiz"
          >
            <div
              className="h-full rounded-full bg-[#10B981] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {completed ? (
            <div className="py-8 text-center">
              <Award
                className="w-12 h-12 text-[#F59E0B] mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="font-display text-[32px] font-extrabold uppercase text-[#F8FAFC] mb-2">
                Pontuação Final: <span className="text-[#F59E0B] tabular-nums">{score} pts</span>
              </h3>
              <p className="text-base text-slate-300 max-w-md mx-auto mb-6">
                {score >= 400
                  ? 'Excelente leitura de jogo! Domina tanto a história nacional como a estatística moderna.'
                  : score >= 200
                    ? 'Bom desempenho na jornada de hoje. Continue a acompanhar as nossas reportagens.'
                    : 'Aquecimento feito! Volte a tentar para melhorar a sua marca pessoal.'}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-extrabold uppercase tracking-wide transition-colors duration-200 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Repetir Quiz do Dia</span>
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-2">
                {currentQuestion.topic}
              </p>

              <h3 className="font-display text-[24px] sm:text-[28px] font-bold uppercase leading-snug text-[#F8FAFC] text-balance mb-6">
                {currentQuestion.question}
              </h3>

              {/* Pill-shaped Answer Options (border-radius: 9999px, min 44x44px) */}
              <div className="flex flex-col gap-3" role="radiogroup" aria-label="Opções de resposta">
                {currentQuestion.options.map((optionText, idx) => {
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isChosen = selectedOption === idx;

                  let buttonClasses =
                    'bg-[#0F172A] border-slate-700 text-[#F8FAFC] hover:border-[#10B981] hover:bg-slate-800/70';

                  if (hasAnswered) {
                    if (isCorrect) {
                      buttonClasses =
                        'bg-[#10B981]/20 border-[#10B981] text-[#F8FAFC]';
                    } else if (isChosen && !isCorrect) {
                      buttonClasses =
                        'bg-rose-500/20 border-rose-500 text-[#F8FAFC]';
                    } else {
                      buttonClasses =
                        'bg-[#0F172A]/60 border-slate-800 text-slate-400 opacity-75';
                    }
                  }

                  return (
                    <button
                      key={optionText}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[48px] px-5 py-3 rounded-full border text-left text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-colors duration-200 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonClasses}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-800 text-xs font-bold text-[#F59E0B] shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{optionText}</span>
                      </span>

                      {hasAnswered && isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correta</span>
                        </span>
                      )}
                      {hasAnswered && isChosen && !isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 shrink-0">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Incorreta</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Editorial Explanation + Next Button */}
              {hasAnswered && (
                <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                    {currentQuestion.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-extrabold uppercase tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {currentIndex + 1 < questions.length
                      ? 'Próxima Pergunta'
                      : 'Ver Resultado'}
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
