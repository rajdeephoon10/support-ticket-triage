import { useState } from "react";
import { analyzeTicket } from "../services/ticketApi";

export function useTicketAnalysis(onSuccess) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitTicket = async (message) => {
    setLoading(true);
    setError("");

    try {
      const data = await analyzeTicket({ message });
      setResult(data);

      if (onSuccess) {
        onSuccess(data);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to analyze ticket.");
    } finally {
      setLoading(false);
    }
  };

  return {
    result,
    loading,
    error,
    submitTicket,
  };
}
