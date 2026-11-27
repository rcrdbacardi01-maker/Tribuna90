export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 text-slate-400">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800/80">
          <div className="md:col-span-5">
            <a
              href="#ultima-hora"
              className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F8FAFC]"
            >
              TRIBUNA <span className="text-[#10B981]">90</span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-md">
              Jornalismo desportivo independente em português de Portugal. Análise tática, resultados ao vivo, estatísticas avançadas e cobertura diária das grandes competições.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-3">
              Secções
            </h2>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <a href="#ultima-hora" className="hover:text-[#10B981] transition-colors">
                  Última Hora
                </a>
              </li>
              <li>
                <a href="#reportagens" className="hover:text-[#10B981] transition-colors">
                  Reportagens
                </a>
              </li>
              <li>
                <a href="#ao-vivo" className="hover:text-[#10B981] transition-colors">
                  Ao Vivo
                </a>
              </li>
              <li>
                <a href="#estatisticas" className="hover:text-[#10B981] transition-colors">
                  Estatísticas
                </a>
              </li>
              <li>
                <a href="#modalidades" className="hover:text-[#10B981] transition-colors">
                  Modalidades
                </a>
              </li>
              <li>
                <a href="#prognosticos" className="hover:text-[#10B981] transition-colors">
                  Prognósticos
                </a>
              </li>
              <li>
                <a href="#quiz" className="hover:text-[#10B981] transition-colors">
                  Quiz do Dia
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-3">
              Redação
            </h2>
            <p className="text-sm text-slate-400">
              Lisboa · Porto · Edição Digital
            </p>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Conteúdo informativo e simulador editorial de prognósticos sem envolvimento de apostas reais.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Tribuna 90. Todos os direitos reservados.</p>
          <p>Português de Portugal · Edição Desportiva</p>
        </div>
      </div>
    </footer>
  );
}
