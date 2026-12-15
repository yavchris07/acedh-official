const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const resourceApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/ressource/`);
    if (!res.ok) throw new Error("Erreur fetch users");
    return res.json();
  },

  create: async (data: FormData) => {
    const res = await fetch(`${API_URL}/ressource/create/`, {
      method: "POST",
      // headers: { "Content-Type": "application/json" },
      body: data,
    });
    if (!res.ok) throw new Error("Erreur création ressource");
    return res.json();
  },

  update: async (id: number, data: FormData) => {
    const res = await fetch(`${API_URL}/ressource/${id}/update/`, {
      method: "PATCH",
      // headers: { "Content-Type": "application/json" },
      body: data,
    });
   if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Détail de l'erreur backend :", errorData);
      throw new Error(
        errorData ? JSON.stringify(errorData) : "Erreur update ressource",
      );
    }

    if (res.status === 204) return null;

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  },

  delete: async (id: number) => {
    const res = await fetch(`${API_URL}/ressource/${id}/delete/`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Détail de l'erreur backend :", errorData);
      throw new Error(
        errorData ? JSON.stringify(errorData) : "Erreur update ressource",
      );
    }

    if (res.status === 204) return null;

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  },
};
