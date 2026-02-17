const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');

// Get all destinations
router.get('/', async (req, res) => {
    try {
        const destinations = await Destination.find();
        res.json(destinations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get by season (good to visit)
router.get('/season/:season', async (req, res) => {
    const season = req.params.season.charAt(0).toUpperCase() + req.params.season.slice(1);
    try {
        // Find destinations where season is in bestSeasons
        const recommended = await Destination.find({ bestSeasons: season });
        // Find destinations where season is in avoidSeasons.season
        const avoid = await Destination.find({ 'avoidSeasons.season': season });

        res.json({ recommended, avoid });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
