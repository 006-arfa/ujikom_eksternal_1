import db from "../configs/db.js";
import fs from 'fs';
import path from 'path';

const getAllNews = async () => {
    const [rows] = await db.query ("SELECT * FROM news");
    return rows;
}

const getNewsById = async (id) => {
    const [rows] = await db.query ("SELECT * FROM news WHERE id = ?", [id]);
    return rows [0];
}

const createNews = async (title, content, category, image_url, created_at) => {
    const [result] = await db.query(
        "INSERT INTO news (title, content, category, image_url, created_at) VALUES (?, ?, ?, ?, ?)",
        [title, content, category, image_url, created_at]
    );
    return { id: result.insertId };
};

const updateNews = async (id, title, content, category, image_url, created_at) => {
    const [result] = await db.query(
        "UPDATE news SET title = ?, content = ?, category = ?, image_url = ?, created_at = ? WHERE id = ?",
        [title, content, category, image_url, created_at, id]
    );
    return result.affectedRows;
};

const deleteNews = async (id) => {
    const [rows] = await db.query("SELECT image_url FROM news WHERE id = ?", [id]);
    if (rows.length === 0) {
        return 0;
    }

    const image_url = rows[0].image_url;

    if (image_url) {
        const imagePath = path.join(process.cwd(), 'uploads', image_url);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
            console.log(`🗑️ Gambar dihapus: ${imagePath}`);
        }
    }

    const [result] = await db.query("DELETE FROM news WHERE id = ?", [id]);
    return result.affectedRows;
};

export { getAllNews, getNewsById, createNews, updateNews, deleteNews };