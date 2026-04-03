import { useState } from "react";

export function TicketForm({ loading, onSubmit }) {
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!message.trim()) {
      setValidationError("Please enter a support ticket message.");
      return;
    }

    setValidationError("");
    await onSubmit(message.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/10 bg-panel/80 p-6 shadow-glow backdrop-blur"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xl text-white">Analyze a support ticket</p>
          <p className="mt-2 max-w-xl text-sm text-slate-300">
            Paste a customer message to classify category, priority, urgency, and extracted keywords.
          </p>
        </div>
        <div className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-amber-200">
          Local NLP
        </div>
      </div>

      <label className="mt-6 block text-sm font-medium text-slate-200" htmlFor="ticket-message">
        Ticket Message
      </label>
      <textarea
        id="ticket-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="mt-2 min-h-44 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-accent"
        placeholder="Example: Users are being charged twice and need a refund ASAP."
      />

      {validationError ? (
        <p className="mt-3 text-sm text-rose-300">{validationError}</p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Analyzing..." : "Analyze Ticket"}
      </button>
    </form>
  );
}
