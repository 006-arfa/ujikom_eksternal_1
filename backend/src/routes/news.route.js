import express from 'express';
import { getNews, getNewsById, createNews, updateNews, deleteNews } from "../controllers/news.controller.js";
import multer from 'multer';
import path from 'path';
import authenticateToken from '../middleware/auth.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + ext);
    }
});
const upload = multer({ storage });

const router = express.Router();

router.get("/", getNews);
router.get("/:id", getNewsById);
router.post("/", authenticateToken, upload.single('image'), createNews);     
router.put("/:id", authenticateToken, upload.single('image'), updateNews); 
router.delete("/:id", authenticateToken, deleteNews);                       

export default router;