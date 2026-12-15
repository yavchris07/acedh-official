const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const reportApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/rapport/`);
    if (!res.ok) throw new Error("Erreur fetch reports");
    return res.json();
  },

  get: async (id: number) => {
    const res = await fetch(`${API_URL}/document_detail/${id}/`);
    if (!res.ok) throw new Error("Erreur fetch report");
    return res.json();
  },

  create: async (data: FormData) => {
    const res = await fetch(`${API_URL}/rapport/create/`, {
      method: "POST",
      body: data,
    });
    if (!res.ok) throw new Error("Erreur création rapport", { cause: res });
    return res.json();
  },

  update: async (id: number, data: FormData) => {
    const res = await fetch(`${API_URL}/rapport/${id}/update/`, {
      method: "PATCH",
      body: data,
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Détail de l'erreur backend :", errorData);
      throw new Error(
        errorData ? JSON.stringify(errorData) : "Erreur update rapport",
      );
    }

    if (res.status === 204) return null;

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  },

  delete: async (id: number) => {
    const res = await fetch(`${API_URL}/rapport/${id}/delete/`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Détail de l'erreur backend :", errorData);
      throw new Error(
        errorData ? JSON.stringify(errorData) : "Erreur update rapport",
      );
    }

    if (res.status === 204) return null;

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  },
};
