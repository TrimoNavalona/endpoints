import type { Request, Response } from 'express';
import * as EtudiantModel from '../../models/etudiantModel';

type EtudiantBody = {
    nom?: string;
};

type EtudiantParams = {
    id: string;
};

const sendError = (res: Response, message: string, status = 500, error?: unknown): Response => {
    if (error instanceof Error) {
        return res.status(status).json({ message, error: error.message });
    }

    return res.status(status).json({ message });
};

export const getAll = async (_req: Request, res: Response): Promise<void> => {
    try {
        const etudiants = await EtudiantModel.findAll();
        res.status(200).json(etudiants);
    } catch (error: unknown) {
        sendError(res, 'Erreur serveur', 500, error);
    }
};

export const getById = async (req: Request<EtudiantParams>, res: Response): Promise<void> => {
    try {
        const id = Number(req.params.id);
        const etudiant = await EtudiantModel.findById(id);
        if (!etudiant) {
            res.status(404).json({ message: 'Étudiant non trouvé' });
            return;
        }
        res.status(200).json(etudiant);
    } catch (error: unknown) {
        sendError(res, 'Erreur serveur', 500, error);
    }
};

export const create = async (req: Request<unknown, unknown, EtudiantBody>, res: Response): Promise<void> => {
    try {
        if (!req.body.nom) {
            res.status(400).json({ message: 'Le nom est requis' });
            return;
        }

        const nouveau = await EtudiantModel.create(req.body.nom);
        res.status(201).json(nouveau);
    } catch (error: unknown) {
        sendError(res, 'Erreur serveur', 500, error);
    }
};

export const update = async (req: Request<EtudiantParams, unknown, EtudiantBody>, res: Response): Promise<void> => {
    try {
        const id = Number(req.params.id);
        const updated = await EtudiantModel.update(id, req.body.nom ?? '');
        if (!updated) {
            res.status(404).json({ message: 'Étudiant non trouvé' });
            return;
        }
        res.status(200).json(updated);
    } catch (error: unknown) {
        sendError(res, 'Erreur serveur', 500, error);
    }
};

const deleteEtudiant = async (req: Request<EtudiantParams>, res: Response): Promise<void> => {
    try {
        const id = Number(req.params.id);
        const success = await EtudiantModel.delete(id);
        if (!success) {
            res.status(404).json({ message: 'Étudiant non trouvé' });
            return;
        }
        res.status(204).send();
    } catch (error: unknown) {
        sendError(res, 'Erreur serveur', 500, error);
    }
};

export { deleteEtudiant as delete };