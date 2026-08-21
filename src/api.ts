export type Etudiant = {
  id: number;
  nom: string;
};


const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Erreur ${res.status}`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
    
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const EtudiantAPI = {
  list: (): Promise<Etudiant[]> =>
    fetch(`${API_URL}/etudiants`).then((res) => handle<Etudiant[]>(res)),

  create: (nom: string): Promise<Etudiant> =>
    fetch(`${API_URL}/etudiants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom }),
    }).then((res) => handle<Etudiant>(res)),

  update: (id: number, nom: string): Promise<Etudiant> =>
    fetch(`${API_URL}/etudiants/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom }),
    }).then((res) => handle<Etudiant>(res)),

  remove: (id: number): Promise<void> =>
    fetch(`${API_URL}/etudiants/${id}`, { method: 'DELETE' }).then((res) =>
      handle<void>(res)
    ),
};
