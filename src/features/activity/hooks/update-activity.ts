import { useState } from "react";
import { activitiesApi } from "../api";

export const useUpdateActivity = () => {
  const [load, setLoading] = useState(false);
  const [er, setError] = useState("");

  const updateAct = async (id: number, formData: FormData) => {
    try {
      setLoading(true);
      setError("");
      const result = await activitiesApi.update(id, formData);
      return result;
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateAct, load, er };
};
