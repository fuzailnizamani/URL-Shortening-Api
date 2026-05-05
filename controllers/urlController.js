const { nanoid } = require('nanoid');
const Url = require('../models/Url');

exports.shortenUrl = async (req, res) => {
    const { longUrl } = req.body;
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';

    try {
        // 1. Check if the URL has already been shortened to save space
        let url = await Url.findOne({ originalUrl: longUrl });

        if (url) {
            return res.json(url);
        }

        // 2. Generate a unique 6-character code
        const urlCode = nanoid(6); 
        const shortUrl = `${baseUrl}/${urlCode}`;

        // 3. Persist the new mapping to MongoDB
        url = new Url({
            originalUrl: longUrl,
            shortUrl,
            urlCode
        });

        await url.save();
        res.status(201).json(url);
    } catch (error) {
        res.status(500).json({ error: 'Server detonated during shortening' });
    }
};