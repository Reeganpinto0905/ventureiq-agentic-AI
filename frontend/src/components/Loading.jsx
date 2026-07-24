const Loading = ({ currentStep }) => {
  const steps = [
    'Supervisor Agent',
    'Market Agent',
    'Competitor Agent',
    'Business Agent',
    'Generating Final Report',
  ]

  return (
    <div className="glass-panel glow-border rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-slate-950/40">
      <div className="flex items-center gap-4 text-slate-100">
        <div className="h-14 w-14 rounded-3xl bg-slate-800/80 p-3 text-sky-300 ring-1 ring-sky-300/20">
          <div className="h-full w-full animate-spin rounded-full border-4 border-slate-700 border-t-sky-400" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-sky-400/80">Analyzing Startup...</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-100">Building your validation report.</h3>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isComplete = index < currentStep
          return (
            <div key={step} className="flex items-center gap-4 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-4">
              <span className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold ${isComplete ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                {isComplete ? '✓' : index + 1}
              </span>
              <div>
                <p className={`text-sm ${isActive ? 'text-sky-300' : 'text-slate-400'}`}>
                  {step}
                </p>
                {isActive && <p className="text-xs text-slate-500">Processing results from the AI agents.</p>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Loading
