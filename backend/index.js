const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tourism-planner')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Routes
const destinationRoutes = require('./routes/destinations');
app.use('/api/destinations', destinationRoutes);

app.get('/', (req, res) => {
    res.send('Tourism Planner API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
