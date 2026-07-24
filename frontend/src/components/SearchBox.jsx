const SearchBox = ({ query, onChange, onSubmit, disabled }) => {
  return (
    <div className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-xl shadow-slate-950/40 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">Describe your startup idea</h2>
          <p className="mt-2 text-sm text-slate-400">
            Provide a short description and let VentureIQ validate the opportunity.
          </p>
        </div>
      </div>

      <textarea
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Describe your startup idea..."
        rows="5"
        className="w-full resize-none rounded-3xl border border-slate-700/80 bg-slate-950/80 p-5 text-sm text-slate-100 outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-500/20"
      />

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          Ready to validate your idea with AI-guided startup intelligence.
        </p>
        <button
          type="button"
          onClick={onSubmit}
          disabled={disabled}
          className="button-ripple inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Analyze Startup
        </button>
      </div>
    </div>
  )
}

export default SearchBox
