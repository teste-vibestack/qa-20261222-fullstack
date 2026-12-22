import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.get('/api/teste', (_req, res) => res.json({ ok: true, versao: 2 }));
app.use(express.static(path.join(root, 'dist')));
app.listen(Number(process.env.PORT || 3000), '0.0.0.0');
