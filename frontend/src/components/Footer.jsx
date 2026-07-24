const Footer = () => {
  return (
    <footer className="mt-16 border-t border-white/10 py-8 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-center sm:flex-row sm:items-center sm:justify-between">
        <p>VentureIQ © 2026. Built for modern AI validation with LangGraph and LangChain.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
          <a href="#hero" className="transition hover:text-sky-300">Home</a>
          <a href="#about" className="transition hover:text-sky-300">About</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
