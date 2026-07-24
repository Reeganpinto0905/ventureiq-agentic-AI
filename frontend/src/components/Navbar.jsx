import { FaGithub, FaMoon, FaSun } from 'react-icons/fa'

const Navbar = ({ theme, onToggleTheme }) => {
  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl border-b border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-slate-100">
        <a href="#hero" className="flex items-center gap-3 text-sm font-semibold tracking-wide text-slate-100 transition hover:text-sky-300">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300 ring-1 ring-sky-300/20 shadow-lg shadow-cyan-500/5">
            V
          </span>
          <div>
            <p className="text-base font-semibold">VentureIQ</p>
            <p className="text-xs text-slate-400">AI Startup Validation</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#hero" className="text-sm text-slate-300 transition hover:text-sky-300">
            Home
          </a>
          <a href="#about" className="text-sm text-slate-300 transition hover:text-sky-300">
            About
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-sky-300">
            <FaGithub /> GitHub
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-600/60 bg-slate-900/80 px-4 text-sm text-slate-100 transition hover:border-sky-300/30 hover:text-sky-300"
        >
          {isDark ? <FaMoon /> : <FaSun />}
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </header>
  )
}

export default Navbar
