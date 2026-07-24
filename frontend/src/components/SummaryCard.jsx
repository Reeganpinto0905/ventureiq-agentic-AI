const SummaryCard = ({ summary }) => {
  return (
    <div className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-xl shadow-slate-950/40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-sky-400/80">Final report</p>
          <h2 className="text-2xl font-semibold text-slate-100">Supervisor Summary</h2>
        </div>
        <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300">
          Insight-ready
        </span>
      </div>
      <div className="mt-6 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-6 text-sm leading-7 text-slate-200">
        {summary}
      </div>
    </div>
  )
}

export default SummaryCard
