import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, CloudRain, Snowflake, Flower2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const seasons = [
    {
        name: 'Summer',
        icon: Sun,
        color: 'text-amber-500',
        bg: 'bg-amber-100',
        description: 'Perfect for hill stations and cool retreats.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
    },
    {
        name: 'Monsoon',
        icon: CloudRain,
        color: 'text-blue-500',
        bg: 'bg-blue-100',
        description: 'Experience lush greenery and waterfalls.',
        image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=1000',
    },
    {
        name: 'Winter',
        icon: Snowflake,
        color: 'text-cyan-500',
        bg: 'bg-cyan-100',
        description: 'Ideal for snow lovers and desert safaris.',
        image: 'https://images.unsplash.com/photo-1485594050903-8e8ee5322318?auto=format&fit=crop&q=80&w=1000',
    },
    {
        name: 'Spring',
        icon: Flower2,
        color: 'text-pink-500',
        bg: 'bg-pink-100',
        description: 'Enjoy blooming gardens and pleasant weather.',
        image: 'https://images.unsplash.com/photo-1490750967868-58cb75069ed6?auto=format&fit=crop&q=80&w=1000',
    },
];

const Home = () => {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000"
                    alt="Travel Hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-20 text-center max-w-3xl px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-6"
                    >
                        Find Your Perfect Trip
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-100 mb-8"
                    >
                        Plan your travel based on the perfect season. We tell you where to go and what to avoid.
                    </motion.p>
                    <motion.a
                        href="#seasons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="inline-flex items-center gap-2 bg-accent hover:bg-sky-400 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105"
                    >
                        Explore Seasons <ArrowRight className="w-5 h-5" />
                    </motion.a>
                </div>
            </section>

            {/* Seasons Grid */}
            <section id="seasons" className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-primary mb-4">Choose Your Season</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Every season has its own charm and challenges. Select a season to discover the best destinations curated just for you.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {seasons.map((season, index) => (
                        <motion.div
                            key={season.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link to={`/season/${season.name.toLowerCase()}`} className="group block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="h-48 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                                    <img src={season.image} alt={season.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className={`absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-sm z-20 ${season.color}`}>
                                        <season.icon className="w-6 h-6" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-primary mb-2">{season.name}</h3>
                                    <p className="text-slate-600 mb-4">{season.description}</p>
                                    <span className="text-accent font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                                        View Guide <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
