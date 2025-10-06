
import React, { useState } from 'react';
import { SERVER_IP, SHOP_URL, DISCORD_URL } from '../constants';

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
  </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 6 9 17l-5-5"></path>
    </svg>
);

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center py-20">
      <img src="https://i.imgur.com/oRNk6Zc.png" alt="ArgonCraft Logo" className="w-64 h-64 md:w-80 md:h-80 object-contain mb-4 animate-pulse-slow"/>
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-cyan-400 animate-text-gradient">
        ArgonCraft
      </h1>
      <p className="mt-4 text-lg md:text-2xl text-gray-300 max-w-2xl">
        Twoja nowa, niesamowita przygoda w świecie Minecraft!
      </p>
      <p className="mt-2 text-md md:text-xl text-gray-400 max-w-2xl">
        Wersja <span className="font-bold text-cyan-400">1.21.4</span> | Survival z autorskimi pluginami i grafikami
      </p>
      
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <div className="bg-gray-800/50 border-2 border-cyan-500 rounded-lg p-3 flex items-center justify-between gap-4 backdrop-blur-sm w-full max-w-xs">
            <p className="text-lg font-mono text-cyan-300">{SERVER_IP}</p>
            <button
                onClick={handleCopy}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold p-2 rounded-md transition-all duration-300 ease-in-out transform hover:scale-105"
                aria-label="Skopiuj adres IP"
            >
                {copied ? <CheckIcon className="w-5 h-5"/> : <CopyIcon className="w-5 h-5"/>}
            </button>
        </div>
        {copied && <span className="text-green-400 text-sm -mt-2 sm:mt-0 sm:ml-2">Skopiowano!</span>}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg">
          Dołącz do Discorda
        </a>
        <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg">
          Odwiedź Sklep
        </a>
      </div>
    </section>
  );
};

export default Hero;