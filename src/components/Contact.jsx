import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { contactData } from '../data';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setStatus('Message sent! (Mock)');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            setStatus('Failed to send message.');
        }
    };

    return (
        <section id="contact" className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden">
            {/* Background Image Layer */}
            {contactData.backgroundImage && (
                <div className="absolute inset-0 z-0">
                    <img
                        src={contactData.backgroundImage}
                        alt="Background"
                        className="w-full h-full object-cover opacity-10 dark:opacity-20 transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white dark:from-gray-950 dark:via-transparent dark:to-gray-950"></div>
                </div>
            )}

            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="lg:text-center mb-16"
                >
                    <h2 className="text-base text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase">{contactData.title}</h2>
                    <p className="mt-2 text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                        {contactData.subtitle}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl mx-auto backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 p-8 lg:p-12 rounded-[2.5rem] border border-gray-200/50 dark:border-gray-800/50 shadow-2xl shadow-blue-500/5"
                >
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8">
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">{contactData.formFields.name}</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="block w-full rounded-2xl border-gray-200 bg-white/50 dark:bg-gray-800/50 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-lg p-4 transition-all"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">{contactData.formFields.email}</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="block w-full rounded-2xl border-gray-200 bg-white/50 dark:bg-gray-800/50 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-lg p-4 transition-all"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">{contactData.formFields.message}</label>
                            <textarea
                                name="message"
                                id="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="block w-full rounded-2xl border-gray-200 bg-white/50 dark:bg-gray-800/50 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-lg p-4 transition-all"
                            ></textarea>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <button
                                type="submit"
                                className="w-full flex justify-center py-5 px-6 border border-transparent rounded-2xl shadow-xl text-xl font-black text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-blue-500/25"
                            >
                                {status || contactData.btnText}
                            </button>
                        </motion.div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
