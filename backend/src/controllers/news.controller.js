import * as newsService from "../services/news.service.js";

const getNews = async (req, res) => {
    try {
        const news = await newsService.getAllNews();
        res.status(200).json({ msg : "Successfully", code : 200, data : news});
    } catch (error) {
        res.status(500).json({ msg : "Error", code : 500, data : error.message});
    }
};

const getNewsById = async (req, res) => {
    try {
        const {id} = req.params;
        const news = await newsService.getNewsById(id);
        if (!news)
            return res.status(404).json({ msg : "News not found", code : 404});
        res.status(200).json({ msg : "Successfully", code : 200, data : news});
    } catch (error) {
        res.status(500).json({ msg : "Error", code : 500, data : error.message});
    }
};

const createNews = async (req, res) => {
    try {
        const { title, content, category = 'Umum' } = req.body;
        const image_url = req.file ? req.file.filename : null;
        const created_at = new Date();

        const news = await newsService.createNews(title, content, category, image_url, created_at);
        res.status(201).json({ msg: "Created Successfully", code: 201, data: news });
    } catch (error) {
        res.status(500).json({ msg: "Error", code: 500, data: error.message });
    }
};

const updateNews = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, category = 'Umum' } = req.body;
        const image_url = req.file ? req.file.filename : null;
        const created_at = new Date(); 

        const affectedRows = await newsService.updateNews(id, title, content, category, image_url, created_at);
        if (affectedRows === 0)
            return res.status(404).json({ msg: "News not found", code: 404 });
        res.status(200).json({ msg: "Updated Successfully", code: 200, data: affectedRows });
    } catch (error) {
        res.status(500).json({ msg: "Error", code: 500, data: error.message });
    }
};

const deleteNews = async (req, res) => {
    try {
        const {id}= req.params;
        const affectedRows = await newsService.deleteNews(id);
        if (affectedRows === 0)
            return res.status(404).json({ msg : "News not found", code : 404});
        res.status(200).json({ msg : "Deleted Successfully", code : 200, data : affectedRows});
    } catch (error) {
        res.status(500).json({ msg : "Error", code : 500, data : error.message});
    }
};

export { getNews, getNewsById, createNews, updateNews, deleteNews };

