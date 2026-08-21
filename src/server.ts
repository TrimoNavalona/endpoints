import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import etudiantRoutes from './routes/etudiantRoute';

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    })
);
app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).json({ status: 'ok', message: 'API étudiant opérationnelle' });
});

app.use('/etudiants', etudiantRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Serveur MVC démarré sur le port ${PORT}`);
});
