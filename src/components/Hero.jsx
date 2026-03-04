import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { heroData } from '../data';

const Hero = () => {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    return (
        <section id="home" className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center bg-white dark:bg-gray-950 px-6 sm:px-12 lg:px-24 pt-20 lg:pt-0 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

            {/* Left Content Column */}
            <div className="flex-1 text-center lg:text-left z-10 lg:pr-12">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block px-4 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-6">
                        {heroData.role}
                    </span>
                    <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mb-6">
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                            {heroData.name}
                        </span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        {heroData.description}
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="w-full sm:w-auto px-10 py-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 text-lg text-center"
                        >
                            {heroData.ctaMain}
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#projects"
                            className="w-full sm:w-auto px-10 py-4 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all text-lg text-center"
                        >
                            {heroData.ctaSecondary}
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            href={heroData.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-xl transition-all"
                            aria-label="GitHub Profile"
                        >
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Right Image Column */}
            <div className="flex-1 mt-12 lg:mt-0 relative flex justify-center items-center z-10 w-full lg:w-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    onClick={() => setIsLightboxOpen(true)}
                    className="relative cursor-zoom-in group"
                >
                    {/* Artistic Frame */}
                    <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[2rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[32rem] lg:h-[32rem] bg-gray-200 dark:bg-gray-800 rounded-[2.5rem] overflow-hidden border-8 border-white dark:border-gray-900 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                        <img
                            src={heroData.profilePic}
                            alt={heroData.name}
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                            loading="eager"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold">
                                View Full Photo
                            </span>
                        </div>
                    </div>
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-2xl shadow-2xl flex items-center space-x-4 border border-gray-100 dark:border-gray-700 z-30">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                        <span className="font-bold text-gray-900 dark:text-white text-sm lg:text-base whitespace-nowrap">Available for Hire</span>
                    </div>
                </motion.div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsLightboxOpen(false)}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative max-w-5xl max-h-full"
                        >
                            <img
                                src={heroData.profilePic}
                                alt="Full Profile"
                                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            />
                            <button
                                onClick={() => setIsLightboxOpen(false)}
                                className="absolute -top-12 right-0 text-white text-4xl font-light hover:text-gray-300"
                            >
                                &times;
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Hero;
