import express from 'express';
import cors from 'cors'; 
import newsRoutes from "./routes/news.route.js";
import { login } from './controllers/auth.controller.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/login', login);
app.use("/news", newsRoutes);

export default app;