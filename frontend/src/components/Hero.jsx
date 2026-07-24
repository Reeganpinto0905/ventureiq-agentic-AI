const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl md:p-12">
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-br from-sky-500/20 via-transparent to-transparent opacity-80" />
      <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-end">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200 ring-1 ring-sky-300/20">
            Modern AI Dashboard
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
            AI Startup Validation Platform
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Validate your startup using multiple AI agents powered by LangGraph and LangChain.
            Generate fast, structured insights across market, competitor, and business analysis.
          </p>
        </div>

        <div className="grid gap-4 rounded-[1.75rem] border border-slate-700/70 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/40">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-400/80">Example prompts</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="rounded-3xl border border-slate-700/80 bg-slate-900/70 p-4 transition hover:border-sky-400/40 hover:bg-slate-800/80">
              Validate an AI interview platform for early-stage hiring teams.
            </li>
            <li className="rounded-3xl border border-slate-700/80 bg-slate-900/70 p-4 transition hover:border-sky-400/40 hover:bg-slate-800/80">
              Analyze a B2B research assistant for healthcare startups.
            </li>
            <li className="rounded-3xl border border-slate-700/80 bg-slate-900/70 p-4 transition hover:border-sky-400/40 hover:bg-slate-800/80">
              Assess market demand for a community-driven AI education tool.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
