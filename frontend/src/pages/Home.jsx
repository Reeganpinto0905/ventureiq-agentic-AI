import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import SearchBox from '../components/SearchBox.jsx'
import Loading from '../components/Loading.jsx'
import AgentStatus from '../components/AgentStatus.jsx'
import ResultCard from '../components/ResultCard.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import Footer from '../components/Footer.jsx'
import { analyzeStartup } from '../services/api.js'

const Home = () => {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedAgents, setCompletedAgents] = useState([])
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  const handleAnalyze = async () => {
    if (!query.trim()) {
      setError('Please describe your startup idea before analyzing.')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)
    setCurrentStep(0)
    setCompletedAgents([])

    try {
      for (let step = 0; step < 4; step += 1) {
        await new Promise((resolve) => setTimeout(resolve, 450))
        setCurrentStep(step)
        setCompletedAgents((prev) => [...new Set([...prev, ['supervisor', 'market', 'competitor', 'business'][step]])])
      }

      const response = await analyzeStartup(query)
      setResult(response)
      setCurrentStep(4)
      setCompletedAgents(['supervisor', 'market', 'competitor', 'business'])
    } catch (err) {
      console.error(err)
      setError('Unable to analyze the startup at this time. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-16 pt-8 md:px-8">
        <Hero />

        <section className="grid gap-8 xl:grid-cols-[1.4fr_0.95fr]">
          <div className="space-y-8">
            <SearchBox query={query} onChange={setQuery} onSubmit={handleAnalyze} disabled={loading} />

            {error && (
              <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5 text-sm text-rose-100">
                {error}
              </div>
            )}

            {loading && <Loading currentStep={currentStep} />}

            {!loading && result && (
              <div className="grid gap-6 lg:grid-cols-2">
                <SummaryCard summary={result.final_summary} />
                <AgentStatus completed={completedAgents} current={4} />
              </div>
            )}
          </div>

          <div className="space-y-6">
            {!loading && result ? (
              <div className="grid gap-6">
                <ResultCard type="market">{result.market_analysis}</ResultCard>
                <ResultCard type="competitor">{result.competitor_analysis}</ResultCard>
                <ResultCard type="business">{result.business_analysis}</ResultCard>
              </div>
            ) : (
              <div className="glass-panel glow-border rounded-[2rem] border border-white/10 p-8 shadow-xl shadow-slate-950/40">
                <p className="text-sm text-slate-400">
                  Launch an analysis to receive AI-powered startup validation across market, competitor, and business domains.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-700/70 bg-slate-950/80 p-5 text-sm text-slate-300">
                    <p className="font-semibold text-slate-100">Fast, professional validation</p>
                    <p className="mt-3 text-slate-400">Receive a clean executive summary and in-depth analysis cards.</p>
                  </div>
                  <div className="rounded-3xl border border-slate-700/70 bg-slate-950/80 p-5 text-sm text-slate-300">
                    <p className="font-semibold text-slate-100">Responsive UI</p>
                    <p className="mt-3 text-slate-400">Mobile-ready layout with polished cards and animation.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="about" className="grid gap-8 rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-2xl shadow-slate-950/40">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">About VentureIQ</p>
            <h2 className="text-3xl font-semibold text-slate-100">A smarter way to validate startup ideas.</h2>
            <p className="max-w-3xl text-base leading-8 text-slate-300">
              VentureIQ synthesizes market data, competitor signals, and business viability to create a single, actionable summary. The dashboard design is optimized for rapid idea validation, investor-ready clarity, and guided AI workflows.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Market Fit', value: 'Demand, segmentation, and growth signals.' },
              { label: 'Competitive Edge', value: 'Positioning, differentiation, and risk.' },
              { label: 'Business Model', value: 'Revenue, monetization, and go-to-market.' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  )
}

export default Home
