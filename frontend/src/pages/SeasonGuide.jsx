import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, ArrowLeft, MapPin } from 'lucide-react';

const SeasonGuide = () => {
    const { season } = useParams();
    const [data, setData] = useState({ recommended: [], avoid: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const formattedSeason = season.charAt(0).toUpperCase() + season.slice(1);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`http://localhost:5000/api/destinations/season/${season}`);
                setData(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Failed to load seasonal guide.');
                setLoading(false);
            }
        };

        if (season) {
            fetchData();
        }
    }, [season]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-accent"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold text-red-500 mb-4">oops!</h2>
                <p className="text-slate-600">{error}</p>
                <Link to="/" className="inline-block mt-8 text-accent hover:underline">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-accent mb-8 transition-colors">
                <ArrowLeft className="w-5 h-5" /> Back to Seasons
            </Link>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                    <span className="text-accent">{formattedSeason}</span> Travel Guide
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Here is your curated list of places to visit and places to skip this {formattedSeason}.
                    We've handled the research so you can enjoy the journey.
                </p>
            </motion.div>

            {/* Recommended Section */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                    <h2 className="text-3xl font-bold text-green-800">Best Places to Visit</h2>
                </div>

                {data.recommended.length === 0 ? (
                    <p className="text-slate-500 italic">No specific recommendations for this season yet.</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.recommended.map((place, index) => (
                            <motion.div
                                key={place._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-slate-100"
                            >
                                <div className="h-56 relative overflow-hidden">
                                    <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-green-600 shadow-sm">
                                        Recommended
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-primary mb-2 flex items-start justify-between">
                                        {place.name}
                                    </h3>
                                    <div className="flex items-center gap-1 text-slate-400 text-sm mb-4">
                                        <MapPin className="w-4 h-4" /> Destination
                                    </div>
                                    <p className="text-slate-600 mb-4 line-clamp-3">{place.description}</p>

                                    {place.attractions && place.attractions.length > 0 && (
                                        <div className="mb-4">
                                            <h4 className="font-semibold text-primary mb-1 text-sm">Must Visit:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {place.attractions.map((attr, i) => (
                                                    <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-md">
                                                        {attr}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-green-50 rounded-lg p-4 mb-4">
                                        <h4 className="font-semibold text-green-800 mb-2 text-sm">Pro Tips:</h4>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-green-700">
                                            {place.tips.map((tip, i) => (
                                                <li key={i}>{tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>

            {/* Avoid Section */}
            <section>
                <div className="flex items-center gap-3 mb-8">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                    <h2 className="text-3xl font-bold text-red-800">Places to Avoid</h2>
                </div>

                {data.avoid.length === 0 ? (
                    <p className="text-slate-500 italic">No specific warnings for this season.</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.avoid.map((place, index) => {
                            const avoidReason = place.avoidSeasons.find(s => s.season === formattedSeason)?.reason;
                            return (
                                <motion.div
                                    key={place._id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white rounded-2xl overflow-hidden shadow-lg group border border-red-100"
                                >
                                    <div className="h-56 relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                                        <div className="absolute inset-0 bg-red-900/10 group-hover:bg-transparent z-10 transition-colors" />
                                        <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                                        <div className="absolute top-4 right-4 bg-red-100 px-3 py-1 rounded-full text-xs font-bold text-red-600 shadow-sm z-20">
                                            Avoid
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-slate-700 mb-2">{place.name}</h3>
                                        <p className="text-slate-500 mb-4 line-clamp-2">{place.description}</p>

                                        <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                                            <h4 className="font-semibold text-red-800 mb-2 text-sm">Why Avoid?</h4>
                                            <p className="text-red-700 text-sm">{avoidReason}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default SeasonGuide;
