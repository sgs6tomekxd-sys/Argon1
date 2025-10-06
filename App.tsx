
import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen bg-cover bg-fixed bg-center" style={{backgroundImage: "url('https://i.imgur.com/4wNDdP2.jpeg')"}}>
      <div className="bg-black bg-opacity-70 backdrop-blur-sm min-h-screen">
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Hero />
          <Features />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;