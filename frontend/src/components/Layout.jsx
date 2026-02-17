import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Map, Sun } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
                        <Compass className="w-8 h-8 text-accent" />
                        <span>TourismPlanner</span>
                    </Link>
                    <nav>
                        <ul className="flex gap-6 font-medium text-slate-600">
                            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><a href="#seasons" className="hover:text-accent transition-colors">Seasons</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-primary text-slate-400 py-8">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <Map className="w-6 h-6 text-accent" />
                        <span className="text-white font-semibold text-lg">TourismPlanner</span>
                    </div>
                    <p>&copy; {new Date().getFullYear()} Tourism Planner. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
