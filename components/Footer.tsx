
import React from 'react';
import { SHOP_URL, DISCORD_URL, SERVER_IP } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 py-8 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <p className="text-2xl font-bold text-white mb-2">ARGON<span className="text-cyan-400">CRAFT</span></p>
        <div className="flex justify-center space-x-6 my-4">
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Discord</a>
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Sklep</a>
        </div>
        <p className="mb-2">IP: <span className="font-mono text-cyan-300">{SERVER_IP}</span></p>
        <p className="text-sm">&copy; {new Date().getFullYear()} ArgonCraft. Wszelkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
};

export default Footer;
