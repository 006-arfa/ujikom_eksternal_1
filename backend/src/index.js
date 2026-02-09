import express from 'express';
import cors from 'cors'; 
import newsRoutes from "./routes/news.route.js";
import { login } from './controllers/auth.controller.js';
import path from 'path';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.post('/login', login);
app.use("/news", newsRoutes);

export default app;