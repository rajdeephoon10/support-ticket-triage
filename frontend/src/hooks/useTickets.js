import { useEffect, useRef, useState } from "react";
import { fetchTickets } from "../services/ticketApi";

export function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (hasLoadedRef.current) {
      return undefined;
    }

    hasLoadedRef.current = true;
    let mounted = true;

    async function loadTickets() {
      if (mounted) {
        setLoading(true);
      }

      try {
        const data = await fetchTickets();

        if (mounted) {
          setTickets(data);
          setError("");
        }
      } catch (requestError) {
        if (mounted) {
          setError(requestError.response?.data?.message || "Unable to load tickets.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    const timerId = window.setTimeout(() => {
      loadTickets();
    }, 150);

    return () => {
      mounted = false;
      window.clearTimeout(timerId);
    };
  }, []);

  const prependTicket = (ticket) => {
    setTickets((currentTickets) => [ticket, ...currentTickets].slice(0, 50));
  };

  return {
    tickets,
    loading,
    error,
    prependTicket,
  };
}
