import { useCallback, useEffect, useState } from "react";
import { reportApi } from "../api";
import type { Report } from "../../../utils/type";

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      // const data = await reportApi.getAll();
      // Adapte selon la structure réelle de ta réponse API :
      const data = await reportApi.getAll();
      setReports(
        Array.isArray(data) ? data : (data.results ?? data.data ?? []),
      );
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReports();
  }, [fetchReports]);

  return { reports, loading, error, refresh: fetchReports };
};
