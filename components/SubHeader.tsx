
import React, { useState, useRef, useEffect } from 'react';
import { 
  SolanaLogo, 
  CubeIcon,
  HelpIcon,
  ListIcon,
  ChevronDownIcon,
  BookmarkIcon,
  KeyboardIcon,
  SpeakerIcon,
  TargetIcon,
  WalletIcon
} from './Icons';
import { DisplayMenu } from './DisplayMenu';

export const SubHeader: React.FC = () => {
  const [isDisplayMenuOpen, setIsDisplayMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsDisplayMenuOpen(false);
      }
    };

    if (isDisplayMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDisplayMenuOpen]);

  return (
    <div className="hidden lg:flex w-full h-14 border-b border-white/10 bg-axiom-bg fixed top-[104px] left-0 z-40 items-center justify-between px-4">
        
        {/* Left: Pulse & Icons */}
        <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-white tracking-tight">Pulse</span>
            <div className="flex items-center gap-2 ml-1">
                <div className="w-8 h-8 rounded-full bg-[#121212] border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors cursor-pointer">
                    <SolanaLogo size={16} />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#121212] border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors cursor-pointer">
                    <CubeIcon size={16} className="text-yellow-600" />
                </div>
            </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-4">
            
            <button className="text-gray-500 hover:text-gray-300">
                <HelpIcon size={18} />
            </button>

            <div className="relative" ref={menuRef}>
                <button 
                    onClick={() => setIsDisplayMenuOpen(!isDisplayMenuOpen)}
                    className={`flex items-center gap-2 border border-white/10 rounded-lg px-3 py-1.5 transition-colors group ${isDisplayMenuOpen ? 'bg-[#252525] text-white' : 'bg-[#1A1A1A] hover:bg-[#252525] text-gray-400 hover:text-white'}`}
                >
                    <ListIcon size={16} className={isDisplayMenuOpen ? "text-white" : "text-gray-400 group-hover:text-white"} />
                    <span className={`text-sm font-medium ${isDisplayMenuOpen ? "text-white" : "text-white"}`}>Display</span>
                    <ChevronDownIcon size={14} className="text-gray-500" />
                </button>

                {isDisplayMenuOpen && <DisplayMenu />}
            </div>

            <div className="flex items-center gap-3 text-gray-500">
                <button className="hover:text-white transition-colors"><BookmarkIcon size={18} /></button>
                <button className="hover:text-white transition-colors"><KeyboardIcon size={18} /></button>
                <button className="hover:text-white transition-colors"><SpeakerIcon size={18} /></button>
                <button className="hover:text-white transition-colors"><TargetIcon size={18} /></button>
            </div>

            <div className="flex items-center gap-2 bg-[#0A0A0A] border border-white/10 rounded-full px-3 py-1.5 ml-2">
                 <div className="flex items-center gap-2 text-white text-sm font-medium border-r border-white/10 pr-3">
                    <WalletIcon size={14} className="text-gray-400" />
                    <span>1</span>
                 </div>
                 <div className="flex items-center gap-1 text-white text-sm font-medium">
                    <SolanaLogo size={14} />
                    <span>0</span>
                    <ChevronDownIcon size={12} className="text-gray-500 ml-1" />
                 </div>
            </div>

        </div>
    </div>
  );
};
