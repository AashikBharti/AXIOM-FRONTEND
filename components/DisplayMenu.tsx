import React, { useState } from 'react';
import { 
  BoltIcon, 
  SunIcon, 
  SearchIcon, 
  HashIcon, 
  EyeIcon, 
  EyeOffIcon, 
  SquareIcon,
  RefreshIcon,
  GridIcon
} from './Icons';
import { ToggleRow } from './DisplayMenuToggleRow';
import { BadgeToggle } from './DisplayMenuBadgeToggle';

export const DisplayMenu: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Layout');

    return (
        <div className="absolute top-full mt-2 right-0 w-72 bg-[#0F0F11] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col z-50 animate-in fade-in zoom-in-95 duration-100">
            
            <div className="p-4 space-y-4">
                
                {/* Metrics (Card Size) */}
                <div className="space-y-2">
                    <span className="text-xs font-semibold text-gray-500">Metrics</span>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col items-center justify-center bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 rounded-lg py-2 cursor-pointer transition-colors">
                            <span className="text-xs text-gray-400">MC 77K</span>
                            <span className="text-xs font-bold text-gray-300">Small</span>
                        </div>
                        <div className="flex flex-col items-center justify-center bg-[#4F83F2]/10 border border-[#4F83F2] rounded-lg py-2 cursor-pointer transition-colors">
                            <span className="text-xs text-[#4F83F2]">MC 77K</span>
                            <span className="text-xs font-bold text-white">Large</span>
                        </div>
                    </div>
                </div>

                {/* Quick Buy */}
                <div className="space-y-2">
                    <span className="text-xs font-semibold text-gray-500">Quick Buy</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['Small', 'Large', 'Mega', 'Ultra'].map((label, i) => (
                            <div key={label} className={`flex flex-col items-center justify-center rounded-lg py-2 cursor-pointer border transition-colors ${i === 2 ? 'bg-[#4F83F2] border-[#4F83F2]' : 'bg-[#1A1A1A] hover:bg-[#252525] border-white/10'}`}>
                                <BoltIcon size={12} className={i === 2 ? "text-white fill-white" : "text-[#4F83F2] fill-[#4F83F2]"} />
                                <span className={`text-[10px] font-bold mt-1 ${i === 2 ? 'text-white' : 'text-gray-300'}`}>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Theme */}
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <SunIcon size={16} className="text-white" />
                    <span>Grey</span>
                </div>

            </div>
            
            <div className="h-px bg-white/10 w-full"></div>

            {/* Tabs */}
            <div className="px-4 pt-3 pb-1">
                <div className="flex items-center bg-[#1A1A1A] p-1 rounded-lg">
                    {['Layout', 'Metrics', 'Extras'].map(tab => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${activeTab === tab ? 'bg-[#2A2A2A] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content (Layout) */}
            <div className="p-4 pt-1 space-y-1">
                <ToggleRow icon={<SearchIcon size={14} />} label="Show Search Bar" active />
                <ToggleRow icon={<HashIcon size={14} />} label="No Decimals" />
                <ToggleRow icon={<EyeIcon size={14} />} label="Show Hidden Tokens" />
                <ToggleRow icon={<EyeOffIcon size={14} />} label="Unhide on Migrated" />
                <ToggleRow icon={<SquareIcon size={14} />} label="Circle Images" />
                <ToggleRow icon={<RefreshIcon size={14} />} label="Progress Bar" />
                <ToggleRow icon={<GridIcon size={14} />} label="Spaced Tables" />
            </div>

            <div className="h-px bg-white/10 w-full"></div>

            {/* Customize Rows */}
            <div className="p-4 space-y-2">
                <span className="text-xs font-semibold text-gray-500">Customize rows</span>
                <div className="flex flex-wrap gap-2">
                    {['Market Cap', 'Volume', 'TX', 'Socials', 'Tax', 'Holders', 'Dev Migrations', 'Dev Creations', 'Top 10 Holder', 'Dev Holding', 'Tracked Dev', 'Funding Time', 'Snipers', 'DEX Paid', 'KOLs'].map(badge => (
                        <BadgeToggle key={badge} label={badge} />
                    ))}
                </div>
            </div>

        </div>
    );
};