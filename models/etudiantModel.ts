import db from '../db';

export type Etudiant = {
    id: number;
    nom: string;
};

export const findAll = async (): Promise<Etudiant[]> => {
    const result = await db.query('SELECT * FROM etudiant ORDER BY id ASC');
    return result.rows;
};

export const findById = async (id: number): Promise<Etudiant | null> => {
    const result = await db.query('SELECT * FROM etudiant WHERE id = $1', [id]);
    return result.rows[0] ?? null;
};

export const create = async (nom: string): Promise<Etudiant> => {
    const result = await db.query(
        'INSERT INTO etudiant (nom) VALUES ($1) RETURNING *',
        [nom]
    );
    return result.rows[0];
};

export const update = async (id: number, nom: string): Promise<Etudiant | null> => {
    const result = await db.query(
        'UPDATE etudiant SET nom = $1 WHERE id = $2 RETURNING *',
        [nom, id]
    );
    return result.rows[0] ?? null;
};

export const deleteEtudiant = async (id: number): Promise<boolean> => {
    const result = await db.query('DELETE FROM etudiant WHERE id = $1', [id]);
    return result.rowCount == null ? false : result.rowCount > 0;
};

export { deleteEtudiant as delete };