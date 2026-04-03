import { PRIORITY_STYLES } from "../types/ticket";

export function TicketTable({ loading, tickets }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-panel/70 backdrop-blur">
      <div className="border-b border-white/10 px-6 py-4">
        <p className="font-display text-lg text-white">Latest Tickets</p>
        <p className="mt-1 text-sm text-slate-400">Newest entries first, capped to the latest 50 tickets.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-slate-300">
            <tr>
              <th className="px-6 py-4 font-medium">Message</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Priority</th>
              <th className="px-6 py-4 font-medium">Urgent</th>
              <th className="px-6 py-4 font-medium">Confidence</th>
              <th className="px-6 py-4 font-medium">Created</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-6 py-5 text-slate-400" colSpan="6">
                  Loading tickets...
                </td>
              </tr>
            ) : null}

            {!loading && tickets.length === 0 ? (
              <tr>
                <td className="px-6 py-5 text-slate-400" colSpan="6">
                  No tickets analyzed yet.
                </td>
              </tr>
            ) : null}

            {!loading
              ? tickets.map((ticket) => (
                  <tr key={ticket._id} className="border-t border-white/5">
                    <td className="max-w-md px-6 py-5 text-slate-100">{ticket.message}</td>
                    <td className="px-6 py-5 text-slate-300">{ticket.category}</td>
                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[ticket.priority]}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-slate-300">{ticket.urgency ? "Yes" : "No"}</td>
                    <td className="px-6 py-5 text-slate-300">{Math.round(ticket.confidence * 100)}%</td>
                    <td className="px-6 py-5 text-slate-400">
                      {new Date(ticket.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
