import React from 'react';
import { motion } from 'framer-motion';
import { aboutData } from '../data';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white dark:bg-gray-950 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24"
            >
                <div className="lg:text-center mb-16">
                    <h2 className="text-base text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase">{aboutData.title}</h2>
                    <p className="mt-2 text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                        {aboutData.subtitle}
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    <div className="w-full lg:w-1/2">
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            {aboutData.description1}
                        </p>
                        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                            {aboutData.description2}
                        </p>
                    </div>

                    <div className="w-full lg:w-1/2 bg-gray-50 dark:bg-gray-900 p-8 lg:p-12 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8">{aboutData.skillsTitle}</h3>
                        <ul className="grid grid-cols-2 gap-6">
                            {aboutData.skills.map((skill, index) => (
                                <motion.li
                                    key={skill}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center text-lg text-gray-700 dark:text-gray-300 font-medium"
                                >
                                    <span className="text-blue-500 mr-3 text-xl">▹</span>
                                    {skill}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
