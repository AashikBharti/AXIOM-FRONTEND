import React from 'react';
import { SettingsIcon, StarIcon, LineChartIcon } from './Icons';

export const FavoritesBar: React.FC = () => {
  return (
    <div className="hidden lg:flex w-full h-10 border-b border-white/10 bg-axiom-bg fixed top-16 left-0 z-45 items-center">
        <div className="flex items-center h-full border-r border-white/10">
            <button className="h-full px-4 text-gray-500 hover:text-white hover:bg-white/5 transition-colors border-r border-white/10 flex items-center justify-center">
                <SettingsIcon size={16} />
            </button>
             <button className="h-full px-4 text-gray-500 hover:text-white hover:bg-white/5 transition-colors border-r border-white/10 flex items-center justify-center">
                <StarIcon size={16} />
            </button>
             <button className="h-full px-4 text-gray-500 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center">
                <LineChartIcon size={16} />
            </button>
        </div>
    </div>
  );
};