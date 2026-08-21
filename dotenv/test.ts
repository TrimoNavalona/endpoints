import express, { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
const app = express();
app.use(express.json());
const SECRET_KEY = 'votre_cle_secrete_super_securisee';
// Interface pour étendre le type Request d'Express
interface AuthenticatedRequest extends Request {
 user?: string | JwtPayload;
}
// 1. Route pour générer un token (Login)
app.post('/login', (req: Request, res: Response) => {
 const { username } = req.body;
 // Création du payload
 const payload = { username };
 // Signature du token (expire dans 1 heure)
 const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
 res.json({ token });
});
// 2. Middleware d'authentification JWT
const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
 const authHeader = req.headers['authorization'];
 const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"
 if (!token) {
 return res.status(401).json({ message: 'Token manquant' });
 }
 jwt.verify(token, SECRET_KEY, (err, decoded) => {
 if (err) {
 return res.status(403).json({ message: 'Token invalide ou expiré' });
 }

 req.user = decoded;
 next();
 });
};
// 3. Route protégée
app.get('/profile', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
 res.json({ message: 'Bienvenue sur votre profil !', user: req.user });
});
app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));
