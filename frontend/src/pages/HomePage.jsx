import { TicketForm } from "../components/TicketForm";
import { ResultPanel } from "../components/ResultPanel";
import { TicketTable } from "../components/TicketTable";
import { useTicketAnalysis } from "../hooks/useTicketAnalysis";
import { useTickets } from "../hooks/useTickets";

export function HomePage() {
  const { tickets, loading: ticketsLoading, error: ticketsError, prependTicket } = useTickets();
  const {
    result,
    loading: analysisLoading,
    error: analysisError,
    submitTicket,
  } = useTicketAnalysis(prependTicket);

  return (
    <main className="min-h-screen px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/35 p-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm uppercase tracking-[0.35em] text-signal">Support Ops</p>
            <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">
              AI-powered ticket triage for fast-moving support teams
            </h1>
            <p className="mt-4 text-base text-slate-300">
              Analyze incoming support tickets with deterministic local NLP, store them centrally, and surface recent triage decisions in real time.
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <TicketForm loading={analysisLoading} onSubmit={submitTicket} />
          <ResultPanel result={result} />
        </section>

        {analysisError ? <p className="mt-4 text-sm text-rose-300">{analysisError}</p> : null}
        {ticketsError ? <p className="mt-4 text-sm text-rose-300">{ticketsError}</p> : null}

        <section className="mt-8">
          <TicketTable loading={ticketsLoading} tickets={tickets} />
        </section>
      </div>
    </main>
  );
}
