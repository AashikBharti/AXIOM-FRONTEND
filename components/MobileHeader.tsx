import React, { useState } from 'react';
import { AxiomLogo, MenuIcon, SearchIcon, WalletIcon, PointsIcon, ChevronDownIcon, CopyIcon, SolanaLogo } from './Icons';
import { NAV_ITEMS } from '../constants';

export const MobileHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
    <div className="flex lg:hidden w-full h-16 border-b border-white/10 bg-axiom-bg px-4 items-center justify-between fixed top-0 left-0 z-50">
      
      {/* Left: Logo */}
      <div className="flex items-center">
        <a href="#" className="text-white">
           <AxiomLogo size={24} />
        </a>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2.5">
        
        {/* Wallet Info (Condensed) */}
        <button className="flex items-center gap-2 bg-[#121212] border border-white/10 px-3 py-2 rounded-full">
          <WalletIcon size={14} className="text-gray-400" />
          <SolanaLogo size={14} />
          <span className="text-sm font-medium text-white">0</span>
          <span className="text-gray-600">|</span>
          <PointsIcon size={14} />
          <span className="text-sm font-medium text-white">0</span>
          <ChevronDownIcon size={12} className="text-gray-500" />
        </button>

        {/* Paste CA Button */}
        <button className="flex items-center gap-1.5 bg-[#1A1A1A] border border-white/10 px-3 py-2 rounded-full text-gray-300 hover:text-white hover:border-white/30 transition-colors">
            <CopyIcon size={14} />
            <span className="text-sm font-medium">Paste CA</span>
        </button>

        {/* Search Icon Button */}
        <button className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-gray-400 border border-white/10 hover:text-white hover:border-white/30 transition-colors">
          <SearchIcon size={18} />
        </button>

        {/* Menu Icon Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-gray-400 border border-white/10 hover:text-white hover:border-white/30 transition-colors"
        >
          <MenuIcon size={20} />
        </button>
      </div>
    </div>

    {/* Mobile Menu Overlay */}
    {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-axiom-bg pt-20 px-6 lg:hidden flex flex-col animate-in fade-in slide-in-from-top-10 duration-200">
            <nav className="flex flex-col gap-6">
                {NAV_ITEMS.map((item) => (
                    <a 
                        key={item.label}
                        href={item.href}
                        className={`text-xl font-medium ${item.highlight ? 'text-axiom-accent' : 'text-gray-300'}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {item.label}
                    </a>
                ))}
                <div className="h-px w-full bg-white/10 my-2"></div>
                <button className="bg-[#4F83F2] text-white font-semibold py-3 rounded-full w-full">
                    Deposit Funds
                </button>
            </nav>
        </div>
    )}
    </>
  );
};