import React from 'react';
import { footerData } from '../data';

const Footer = () => {
    return (
        <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-gray-400">&copy; {new Date().getFullYear()} {footerData.copyright}. All rights reserved.</p>
                </div>
                <div className="flex space-x-6">
                    {footerData.links.map((link) => (
                        <a key={link.name} href={link.url} className="text-gray-400 hover:text-white transition-colors">
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
