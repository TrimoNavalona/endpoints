import { useEffect, useState, FormEvent } from 'react';
import { Etudiant, EtudiantAPI } from './api';

type LoadState = 'loading' | 'ready' | 'error';

function App() {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const [nouveauNom, setNouveauNom] = useState('');
  const [creating, setCreating] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingNom, setEditingNom] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  const [removingId, setRemovingId] = useState<number | null>(null);

  const charger = () => {
    setLoadState('loading');
    EtudiantAPI.list()
      .then((data) => {
        setEtudiants(data);
        setLoadState('ready');
      })
      .catch((err: Error) => {
        setErrorMsg(err.message);
        setLoadState('error');
      });
  };

  useEffect(() => {
    charger();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    const nom = nouveauNom.trim();
    if (!nom) return;
    setCreating(true);
    try {
      const nouveau = await EtudiantAPI.create(nom);
      setEtudiants((prev) => [...prev, nouveau]);
      setNouveauNom('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Échec de l’inscription');
      setLoadState('error');
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (etu: Etudiant) => {
    setEditingId(etu.id);
    setEditingNom(etu.nom);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingNom('');
  };

  const handleSaveEdit = async (id: number) => {
    const nom = editingNom.trim();
    if (!nom) return;
    setSavingEdit(true);
    try {
      const updated = await EtudiantAPI.update(id, nom);
      setEtudiants((prev) => prev.map((e) => (e.id === id ? updated : e)));
      cancelEdit();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Échec de la modification');
      setLoadState('error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleRemove = async (id: number) => {
    setRemovingId(id);
    try {
      await EtudiantAPI.remove(id);
      setEtudiants((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Échec du retrait');
      setLoadState('error');
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="page">
      <header className="masthead">
        <div className="masthead__text">
          <p className="masthead__eyebrow">Registre officiel</p>
          <h1 className="masthead__title">
            Registre <em>des étudiants</em>
          </h1>
          <p className="masthead__meta">
            {loadState === 'ready' &&
              `${etudiants.length} ${etudiants.length > 1 ? 'inscrits' : 'inscrit'} au registre`}
            {loadState === 'loading' && 'Consultation du registre…'}
            {loadState === 'error' && 'Registre inaccessible'}
          </p>
        </div>
        <div className="stamp" aria-hidden="true">
          <span>HEI</span>
        </div>
      </header>

      <section className="card">
        <h2 className="card__title">Nouvel inscrit</h2>
        <form className="enroll-form" onSubmit={handleCreate}>
          <label className="enroll-form__field">
            <span>Nom de l’étudiant</span>
            <input
              type="text"
              value={nouveauNom}
              onChange={(e) => setNouveauNom(e.target.value)}
              placeholder="ex. Rasoanaivo Hery"
              disabled={creating}
            />
          </label>
          <button
            type="submit"
            className="stamp-button"
            disabled={creating || !nouveauNom.trim()}
          >
            {creating ? 'Inscription…' : 'Inscrire'}
          </button>
        </form>
      </section>

      <section className="card ledger">
        <h2 className="card__title">Registre</h2>

        {loadState === 'error' && (
          <div className="notice notice--error">
            <p>Impossible de joindre le registre — {errorMsg}</p>
            <button className="text-action" onClick={charger}>
              Réessayer
            </button>
          </div>
        )}

        {loadState === 'loading' && <p className="notice">Chargement du registre…</p>}

        {loadState === 'ready' && etudiants.length === 0 && (
          <p className="notice">
            Le registre est vide. Inscrivez le premier étudiant ci-dessus.
          </p>
        )}

        {loadState === 'ready' && etudiants.length > 0 && (
          <table className="ledger__table">
            <thead>
              <tr>
                <th className="ledger__col-num">Nº</th>
                <th>Nom</th>
                <th className="ledger__col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((etu) => (
                <tr key={etu.id}>
                  <td className="ledger__col-num">
                    {String(etu.id).padStart(3, '0')}
                  </td>
                  <td>
                    {editingId === etu.id ? (
                      <input
                        type="text"
                        className="inline-input"
                        value={editingNom}
                        onChange={(e) => setEditingNom(e.target.value)}
                        disabled={savingEdit}
                        autoFocus
                      />
                    ) : (
                      etu.nom
                    )}
                  </td>
                  <td className="ledger__col-actions">
                    {editingId === etu.id ? (
                      <>
                        <button
                          className="text-action"
                          onClick={() => handleSaveEdit(etu.id)}
                          disabled={savingEdit || !editingNom.trim()}
                        >
                          {savingEdit ? 'Enregistrement…' : 'Enregistrer'}
                        </button>
                        <span className="sep">·</span>
                        <button className="text-action" onClick={cancelEdit}>
                          Annuler
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="text-action" onClick={() => startEdit(etu)}>
                          Modifier
                        </button>
                        <span className="sep">·</span>
                        <button
                          className="text-action text-action--danger"
                          onClick={() => handleRemove(etu.id)}
                          disabled={removingId === etu.id}
                        >
                          {removingId === etu.id ? 'Retrait…' : 'Retirer'}
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default App;
