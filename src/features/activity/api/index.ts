const API_URL = import.meta.env.VITE_API_URL;

export const activitiesApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/activite/`);
    if (!res.ok) throw new Error("Erreur fetch activity");
    return res.json();
  },

  get: async (id: number) => {
    const res = await fetch(`${API_URL}/activite/${id}/`);
    if (!res.ok) throw new Error("Erreur fetch activity");
    return res.json();
  },

  create: async (data: FormData) => {
    const res = await fetch(`${API_URL}/activite/create/`, {
      method: "POST",
      // headers: { "Content-Type": "application/json" },
      body: data,
    });
    if (!res.ok) throw new Error("Erreur création activity");
    return res.json();
  },

  update: async (id: number, data: FormData) => {
    const res = await fetch(`${API_URL}/activite/${id}/update/`, {
      method: "PATCH",
      // headers: { "Content-Type": "application/json" },
      body: data,
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Détail de l'erreur backend :", errorData);
      throw new Error(
        errorData ? JSON.stringify(errorData) : "Erreur update activity",
      );
    }

    if (res.status === 204) return null;

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  },

  delete: async (id: number) => {
    const res = await fetch(`${API_URL}/activite/${id}/delete/`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Erreur delete user");
    return true;
  },
};
