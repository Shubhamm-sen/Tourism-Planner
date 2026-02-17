const mongoose = require('mongoose');
const Destination = require('./models/Destination');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tourism-planner')
    .then(() => console.log('MongoDB connected for seeding'))
    .catch(err => console.log(err));

const seedDestinations = [
    // --- WINTER DESTINATIONS ---
    {
        name: 'Manali, Himachal Pradesh',
        description: 'A high-altitude Himalayan resort town famous for its cool climate and snow-capped mountains.',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Vashisht Hot Springs'],
        bestSeasons: ['Summer', 'Winter'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'High risk of landslides and heavy rainfall.' }
        ],
        tips: ['Carry heavy woolens in winter.', 'Book hotels in advance during peak season.']
    },
    {
        name: 'Gulmarg, Kashmir',
        description: 'A premier skiing destination known for its stunning snow-covered landscapes.',
        image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&q=80&w=1000', // Replaced with a reliable snow/mountain image
        attractions: ['Gulmarg Gondola', 'Ski Resort', 'Alpather Lake'],
        bestSeasons: ['Winter', 'Summer'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'Unpredictable weather and potential travel disruptions.' }
        ],
        tips: ['Book the Gondola ride online in advance.', 'Hire a licensed guide for skiing.']
    },
    {
        name: 'Rann of Kutch, Gujarat',
        description: 'The white salt desert comes alive during the Rann Utsav with culture and crafts.',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1000',
        attractions: ['White Desert', 'Kalo Dungar', 'Mandvi Beach'],
        bestSeasons: ['Winter'],
        avoidSeasons: [
            { season: 'Summer', reason: 'Unbearably hot with temperatures soaring above 45°C.' }
        ],
        tips: ['Visit during a full moon night for a magical view.', 'Book tent city accommodation early.']
    },
    {
        name: 'Jaisalmer, Rajasthan',
        description: 'The Golden City, known for its yellow sandstone architecture and desert safari.',
        image: 'https://images.unsplash.com/photo-1582556363654-e0544c489c62?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Jaisalmer Fort', 'Sam Sand Dunes', 'Patwon Ki Haveli'],
        bestSeasons: ['Winter'],
        avoidSeasons: [
            { season: 'Summer', reason: 'Extreme desert heat.' }
        ],
        tips: ['Enjoy a camel safari at sunset.', 'Camp overnight in the dunes.']
    },
    {
        name: 'Auli, Uttarakhand',
        description: 'A bugyal (meadow) known for its ski slopes and panoramic views of the Himalayas.',
        image: 'https://images.unsplash.com/photo-1629094776899-2782928574e4?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Auli Artificial Lake', 'Skiing Slopes', 'Joshimath'],
        bestSeasons: ['Winter'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'Slippery roads and landslide risks.' }
        ],
        tips: ['Carry good quality trekking shoes.', 'Check snowfall updates before visiting.']
    },

    // --- SPRING DESTINATIONS ---
    {
        name: 'Valley of Flowers, Uttarakhand',
        description: 'A vibrant national park known for its endemic alpine flowers and diverse flora.',
        image: 'https://images.unsplash.com/photo-1463130491716-44b20a501bf3?auto=format&fit=crop&q=80&w=1000', // Updated
        attractions: ['Floral Pastures', 'Hemkund Sahib', 'Pushpawati River'],
        bestSeasons: ['Spring', 'Summer'], // Late Spring/Early Summer is best
        avoidSeasons: [
            { season: 'Winter', reason: 'Park is closed due to heavy snow.' }
        ],
        tips: ['The trek requires good physical fitness.', 'Permits are required for entry.']
    },
    {
        name: 'Darjeeling, West Bengal',
        description: 'Queen of the Hills, famous for tea plantations and the Kanchenjunga view.',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=1000', // Updated: Himalayan train/landscape
        attractions: ['Tiger Hill', 'Batasia Loop', 'Tea Gardens', 'Himalayan Mountaineering Institute'],
        bestSeasons: ['Spring', 'Summer'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'Frequent landslides and fog obscuring views.' }
        ],
        tips: ['Wake up early for the sunrise at Tiger Hill.', 'Take a ride on the Toy Train.']
    },
    {
        name: 'Ooty, Tamil Nadu',
        description: 'A popular hill station in the Nilgiri Hills, known for its gardens and lake.',
        image: 'https://images.unsplash.com/photo-1533254921965-02098d5c4ce7?auto=format&fit=crop&q=80&w=1000', // Updated: Nature/forest
        attractions: ['Ooty Lake', 'Botanical Gardens', 'Doddabetta Peak'],
        bestSeasons: ['Spring', 'Summer'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'Heavy rains can dampen outdoor activities.' }
        ],
        tips: ['Visit the Botanical Gardens for the flower show in May.', 'Try homemade chocolates.']
    },
    {
        name: 'Rishikesh, Uttarakhand',
        description: 'The Yoga Capital of the World, situated on the banks of the Ganges.',
        image: 'https://images.unsplash.com/photo-1588527267434-d0272b152766?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Laxman Jhula', 'Beatles Ashram', 'Triveni Ghat'],
        bestSeasons: ['Spring', 'Autumn'],
        avoidSeasons: [
            { season: 'Monsoon', reason: 'River rafting is closed; heavy rains.' },
            { season: 'Summer', reason: 'Can get quite hot in May/June.' }
        ],
        tips: ['Attend the evening Ganga Aarti.', 'Try white water rafting if open.']
    },
    {
        name: 'Coorg, Karnataka',
        description: 'Known as the Scotland of India, famous for coffee plantations and misty hills.',
        image: 'https://images.unsplash.com/photo-1596323080760-22c60c2b48a1?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Abbey Falls', 'Raja\'s Seat', 'Dubare Elephant Camp'],
        bestSeasons: ['Spring', 'Winter'],
        avoidSeasons: [
            { season: 'Summer', reason: 'Mid-summer can be warm.' }
        ],
        tips: ['Stay in a coffee estate homestay.', 'Buy local spices and coffee.']
    },

    // --- OTHER SEASON FAVORITES (Keeping some original ones) ---
    {
        name: 'Goa',
        description: 'Famous for its beaches, nightlife, and Portuguese heritage.',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Baga Beach', 'Fort Aguada', 'Dudhsagar Falls'],
        bestSeasons: ['Winter'],
        avoidSeasons: [
            { season: 'Summer', reason: 'Extremely hot and humid.' },
            { season: 'Monsoon', reason: 'Heavy rains, swimming in sea is dangerous.' }
        ],
        tips: ['Rent a scooter to explore freely.', 'Try local Goan cuisine like Vindaloo.']
    },
    {
        name: 'Kerala (Backwaters)',
        description: 'Known as God\'s Own Country, famous for backwaters and greenery.',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Alleppey Houseboats', 'Munnar Tea Gardens', 'Varkala Beach'],
        bestSeasons: ['Winter', 'Monsoon'], // Monsoon tourism is a thing in Kerala
        avoidSeasons: [
            { season: 'Summer', reason: 'High humidity and heat.' }
        ],
        tips: ['Try an Ayurvedic massage.', 'Houseboat stay is a must.']
    },
    {
        name: 'Ladakh',
        description: 'A region in Indian Kashmir known for its stark mountain scenery.',
        image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=1000',
        attractions: ['Pangong Lake', 'Nubra Valley', 'Thiksey Monastery'],
        bestSeasons: ['Summer', 'Spring'],
        avoidSeasons: [
            { season: 'Winter', reason: 'Extremely cold, roads closed due to snow.' }
        ],
        tips: ['Acclimatize for 24 hours to avoid altitude sickness.', 'Carry cash as ATMs are scarce.']
    }
];

const seedDB = async () => {
    await Destination.deleteMany({});
    await Destination.insertMany(seedDestinations);
    console.log('Database seeded!');
    mongoose.connection.close();
};

seedDB();
