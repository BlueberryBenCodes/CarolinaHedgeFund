import { MarketDashboard } from '@/components/MarketDashboard';
import { PitchPipeline } from '@/components/PitchPipeline';
import { memoWorkflow, researchCards, strategies } from '@/data/siteData';

const placements = ['Citadel', 'Morgan Stanley', 'Goldman Sachs', 'J.P. Morgan', 'and more'];

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-b from-navy to-[#173A5E] text-white">
        <div className="section-shell py-24">
          <p className="text-sm uppercase tracking-[0.2em] text-carolina">UNC Kenan-Flagler</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">Carolina Hedge Fund</h1>
          <p className="mt-5 max-w-2xl text-base text-slate-200 md:text-lg">
            UNC&apos;s multi-strategy student investment organization developing institutional-quality research across public markets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#research" className="rounded-md bg-carolina px-5 py-3 text-sm font-semibold text-navy transition hover:bg-[#70B8E6]">View Research</a>
            <a href="#footer" className="rounded-md border border-slate-300/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Join CHF</a>
          </div>
        </div>
      </section>

      <section className="section-shell" id="about">
        <h2 className="text-3xl font-semibold text-navy">About CHF</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
          Carolina Hedge Fund is a student-run organization under the UNC Undergraduate Finance Society. Originally founded as the
          Fixed Income Association (FIA), the group evolved into the Wealth Management Association (WMA) and is now rebranded as CHF
          to reflect a broader, multi-strategy investment mandate.
        </p>
      </section>

      <section className="section-shell pt-4">
        <h2 className="text-3xl font-semibold text-navy">Strategies</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {strategies.map((strategy) => (
            <article key={strategy.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
              <h3 className="text-xl font-semibold text-navy">{strategy.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{strategy.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell bg-mist/60" id="risk">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
            <h2 className="text-3xl font-semibold text-navy">Risk &amp; Strategy</h2>
            <p className="mt-3 text-sm text-slate-700">The Risk &amp; Strategy team publishes a weekly memo with a disciplined review cycle:</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {memoWorkflow.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-carolina" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-slate-200 bg-mist p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Memo Preview • Week 9</p>
              <p className="mt-2 text-sm text-slate-700">Rates repriced higher after payroll surprise; team adjusts duration exposure and updates two existing short catalysts ahead of earnings.</p>
            </div>
          </div>
          <div className="space-y-6">
            <MarketDashboard />
            <PitchPipeline />
          </div>
        </div>
      </section>

      <section className="section-shell" id="research">
        <h2 className="text-3xl font-semibold text-navy">Research</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {researchCards.map((card) => (
            <article key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-panel">
              <h3 className="text-base font-semibold text-navy">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{card.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell pt-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
          <h2 className="text-2xl font-semibold text-navy">Select Placement Outcomes</h2>
          <p className="mt-2 text-sm text-slate-600">Recent CHF alumni have earned roles across top investment and banking platforms.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
            {placements.map((firm, idx) => (
              <span key={firm}>
                {firm}
                {idx !== placements.length - 1 ? <span className="ml-3 text-slate-400">•</span> : null}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer id="footer" className="mt-10 border-t border-slate-200 bg-white">
        <div className="section-shell flex flex-col justify-between gap-6 py-10 md:flex-row md:items-end">
          <div>
            <p className="text-lg font-semibold text-navy">Carolina Hedge Fund</p>
            <p className="text-sm text-slate-600">UNC Kenan-Flagler • Student-run organization</p>
          </div>
          <div className="flex gap-5 text-sm text-slate-600">
            <a href="#research" className="hover:text-navy">Research</a>
            <a href="#footer" className="hover:text-navy">Join</a>
            <a href="mailto:chf@unc.edu" className="hover:text-navy">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
