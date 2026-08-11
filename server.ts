const express = require('express');
const etudiantRoutes = require('./routes/etudiantRoutes');
const app = express();
app.use(express.json());
// Association de la route principale /etudiants
app.use('/etudiants', etudiantRoutes);
app.listen(3000, () => {
    console.log('Serveur MVC démarré sur http://localhost:3000');
});
