import { FaCheckCircle, FaCircleNotch } from 'react-icons/fa'

const AgentStatus = ({ completed, current }) => {
  const agents = [
    { name: 'Supervisor Agent', key: 'supervisor' },
    { name: 'Market Agent', key: 'market' },
    { name: 'Competitor Agent', key: 'competitor' },
    { name: 'Business Agent', key: 'business' },
  ]

  return (
    <div className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-xl shadow-slate-950/40">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-sky-400/80">Execution status</p>
          <h2 className="text-2xl font-semibold text-slate-100">Agent progress</h2>
        </div>
      </div>
      <div className="space-y-3">
        {agents.map((agent, index) => {
          const isCompleted = completed.includes(agent.key)
          const isCurrent = current === index

          return (
            <div key={agent.key} className="flex items-center justify-between rounded-3xl border border-slate-700/70 bg-slate-950/80 p-4 transition hover:border-sky-400/30">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sky-300 ring-1 ring-sky-300/20">
                  {isCompleted ? <FaCheckCircle className="h-5 w-5" /> : <FaCircleNotch className="h-5 w-5 animate-spin" />}
                </div>
                <div>
                  <p className={isCurrent ? 'text-sky-300' : 'text-slate-200'}>{agent.name}</p>
                  <p className="text-xs text-slate-500">{isCompleted ? 'Complete' : isCurrent ? 'Running' : 'Pending'}</p>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isCompleted ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                {isCompleted ? 'Done' : 'Waiting'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AgentStatus
