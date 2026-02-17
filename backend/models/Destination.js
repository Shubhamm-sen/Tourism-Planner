const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String, // URL to image
        required: true,
    },
    attractions: [String], // Specific places to visit within the destination
    bestSeasons: [{
        type: String,
        enum: ['Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn'],
    }],
    avoidSeasons: [{
        season: {
            type: String,
            enum: ['Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn'],
        },
        reason: String,
    }],
    tips: [String],
}, { timestamps: true });

module.exports = mongoose.model('Destination', destinationSchema);
