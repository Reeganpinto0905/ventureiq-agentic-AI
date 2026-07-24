import { useState } from 'react'
import { FaChartLine, FaGlobe, FaShieldAlt, FaLightbulb } from 'react-icons/fa'

const iconMap = {
  summary: <FaLightbulb className="h-5 w-5" />,
  market: <FaGlobe className="h-5 w-5" />,
  competitor: <FaChartLine className="h-5 w-5" />,
  business: <FaShieldAlt className="h-5 w-5" />,
}

const titleMap = {
  summary: 'Supervisor Summary',
  market: 'Market Analysis',
  competitor: 'Competitor Analysis',
  business: 'Business Analysis',
}

const ResultCard = ({ type, title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen)
  const icon = iconMap[type] || iconMap.summary

  return (
    <div className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-xl shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-sky-400/30">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <div className="flex items-center gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-sky-300 ring-1 ring-sky-300/20">
            {icon}
          </span>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">{title || titleMap[type]}</h3>
            <p className="text-sm text-slate-400">Tap to {open ? 'collapse' : 'expand'} the analysis.</p>
          </div>
        </div>
        <span className="text-sm font-semibold text-slate-400">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="mt-6 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-5 text-sm leading-7 text-slate-200">
          {children}
        </div>
      )}
    </div>
  )
}

export default ResultCard
