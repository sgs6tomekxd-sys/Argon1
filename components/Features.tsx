
import React from 'react';
import { FEATURES } from '../constants';
import FeatureSection from './FeatureSection';

const Features: React.FC = () => {
  return (
    <section className="py-20">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
        Odkryj <span className="text-cyan-400">Unikalne</span> Funkcje Serwera
      </h2>
      <div className="space-y-24">
        {FEATURES.map((feature, index) => (
          <FeatureSection 
            key={feature.title} 
            feature={feature} 
            isReversed={index % 2 !== 0} 
          />
        ))}
      </div>
    </section>
  );
};

export default Features;
