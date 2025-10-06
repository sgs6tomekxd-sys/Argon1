
import React from 'react';
import type { Feature } from '../types';

interface FeatureSectionProps {
  feature: Feature;
  isReversed: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ feature, isReversed }) => {
  const { title, description, image1, image2 } = feature;

  const imageContainerClass = image2 
    ? "grid grid-cols-1 sm:grid-cols-2 gap-4 w-full" 
    : "w-full";
  
  const textOrderClass = isReversed ? 'md:order-last' : '';
  const imageOrderClass = isReversed ? 'md:order-first' : '';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className={`flex flex-col justify-center ${textOrderClass}`}>
        <h3 className="text-3xl font-bold mb-4 text-cyan-400">{title}</h3>
        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>
      <div className={`flex justify-center items-center ${imageOrderClass}`}>
        <div className={imageContainerClass}>
            <img 
                src={image1} 
                alt={title} 
                className="rounded-lg shadow-2xl object-cover w-full h-full transform transition-all duration-500 ease-in-out hover:scale-110 hover:-rotate-2 hover:shadow-cyan-400/50 border-4 border-gray-700 hover:border-cyan-500"
            />
            {image2 && (
                <img 
                    src={image2} 
                    alt={`${title} - dodatkowy obraz`} 
                    className="rounded-lg shadow-2xl object-cover w-full h-full transform transition-all duration-500 ease-in-out hover:scale-110 hover:-rotate-2 hover:shadow-cyan-400/50 border-4 border-gray-700 hover:border-cyan-500"
                />
            )}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;