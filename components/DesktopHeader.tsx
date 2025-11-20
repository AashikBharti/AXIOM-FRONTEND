
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { AxiomLogo, SearchIcon, BnbLogo, ChevronDownIcon, StarIcon, BellIcon, WalletIcon, PointsIcon } from './Icons';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

export const DesktopHeader: React.FC = () => {
  const [activeNav, setActiveNav] = useState('Discover');

  return (
    <header className="hidden lg:flex w-full h-16 border-b border-border bg-background px-4 items-center justify-between fixed top-0 left-0 z-50">
      
      {/* Left Section: Logo & Nav */}
      <div className="flex items-center gap-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" aria-label="Axiom Pro Home">
          <div className="relative">
             <div className="border border-foreground text-foreground p-1 rounded-sm">
                <AxiomLogo size={16} className="text-foreground" />
             </div>
          </div>
          <span className="text-xl font-semibold tracking-tight text-foreground">AXIOM</span>
          <Badge variant="outline" className="text-[10px] px-1 py-0 h-5 border-muted-foreground/20 text-muted-foreground">Pro</Badge>
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-6" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActiveNav(item.label)}
              className={`text-sm font-medium transition-colors duration-200 
                ${item.highlight ? 'text-primary hover:text-primary/80' : 
                  activeNav === item.label ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Right Section: Actions */}
      <div className="flex items-center gap-3">
        
        {/* Search Bar */}
        <div className="relative group w-64">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-hover:text-foreground transition-colors" size={16} />
          <Input 
            type="text" 
            placeholder="Search by token or CA..." 
            className="pl-9 pr-12 bg-secondary border-border focus-visible:ring-primary rounded-full"
            aria-label="Search tokens"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground border border-border px-1.5 rounded-full bg-background" aria-hidden="true">/</span>
        </div>

        {/* Chain Selector (BNB Style - Active) */}
        <Button variant="outline" size="sm" className="gap-2 rounded-full border-[#F3BA2F] bg-[#F3BA2F]/10 text-[#F3BA2F] hover:bg-[#F3BA2F]/20 hover:text-[#F3BA2F] h-9 shadow-[0_0_10px_rgba(243,186,47,0.2)]" aria-label="Select Chain: BNB">
          <BnbLogo size={16} />
          <span className="text-sm font-bold">BNB</span>
          <ChevronDownIcon size={14} className="text-[#F3BA2F]" />
        </Button>

        {/* Deposit Button (Gradient) */}
        <Button variant="default" size="sm" className="rounded-full font-bold px-6 h-9 bg-gradient-to-r from-[#4F83F2] to-[#3366FF] hover:opacity-90 border-0 shadow-lg shadow-blue-500/20">
          Deposit
        </Button>

        {/* Icon Buttons */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full h-9 w-9" aria-label="Favorites">
            <StarIcon size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full h-9 w-9" aria-label="Notifications">
            <BellIcon size={18} />
          </Button>
        </div>

        {/* Wallet Info */}
        <button className="flex items-center gap-3 bg-secondary border border-border hover:bg-secondary/80 px-3 py-1.5 rounded-full transition-colors ml-1 h-9" aria-label="Wallet Connected: 0 SOL">
          <div className="flex items-center gap-2 text-foreground text-sm font-medium border-r border-border pr-3">
            <WalletIcon size={14} className="text-muted-foreground" />
            <span>0</span>
          </div>
          <div className="flex items-center gap-1.5 text-foreground text-sm font-medium">
            <PointsIcon size={14} />
            <span>0</span>
            <ChevronDownIcon size={12} className="text-muted-foreground ml-1" />
          </div>
        </button>

        {/* Profile Avatar/Settings */}
        <div role="button" aria-label="User Profile" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 cursor-pointer transition-all">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
             </svg>
        </div>

      </div>
    </header>
  );
};
