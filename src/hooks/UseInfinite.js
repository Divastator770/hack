import { useState, useCallback } from "react";
import axios from "axios";

export default function useInfiniteQuestions(prompt) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stopped, setStopped] = useState(false);

  const fetchQuestions = useCallback(async () => {
    if (loading || stopped || !prompt) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/generate", { prompt });
      setQuestions(prev => [...prev, ...res.data.questions]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [prompt, loading, stopped]);

  return { questions, fetchQuestions, loading, stopped, setStopped };
}
