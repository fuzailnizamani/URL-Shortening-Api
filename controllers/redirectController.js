const Url = require('../models/Url');

exports.redirect = async (req, res) => {
    try {
        // Find the record by the code provided in the URL params
        const url = await Url.findOne({ urlCode: req.params.code });

        if (url) {
            // Increment the click counter for analytics
            url.clicks++;
            await url.save();

            // Perform the surgical redirect
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json('No URL found for this code');
        }
    } catch (error) {
        res.status(500).json({ error: 'Redirection system failure' });
    }
};