import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import AuthRoute from './routes/authRoute';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

app.get('/', async (req: Request, res: Response) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            message: "L'API Express en TypeScript fonctionne !",
            dbTime: result.rows[0].now
        });
    } catch (error) {
        res.status(500).json({ error: "Erreur de connexion à la base de données" });
    }
});

app.get('/kurosawa', (req: Request, res: Response) => {
    try {
        AuthRoute.getPasswordByName("kurosawa").then(password => {
            res.json(password)
        })
    } catch (error) {
        console.log(error)
    }
})

app.post('/login', (req: Request, res: Response) => {
    const { username, password } = req.body;

    AuthRoute.getPasswordByName(username).then((storedPassword) => {
        if (password === storedPassword) {
            const token = jwt.sign({ username }, process.env.JWT_SECRET || 'votre_cle_secrete_super_securisee', { expiresIn: '1h' });
            res.json({ message: "Connexion réussie", token });
        } else {
            res.status(401).json({ error: "Identifiants incorrects" });
        }
    }).catch((error) => {
        res.status(401).json({ error: "Identifiants incorrects" });
    });
});

app.listen(PORT, () => {
    console.log(`[serveur]: Serveur démarré sur http://localhost:${PORT}`);
});
