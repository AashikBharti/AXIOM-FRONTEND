
import React from 'react';
import { 
    SettingsIcon, 
    WalletIcon, 
    ChartIcon, 
    BoltIcon, 
    BitcoinIcon, 
    EthereumIcon, 
    SolanaLogo, 
    SignalIcon,
    ChevronDownIcon,
    LayoutIcon,
    BellIcon,
    PaletteIcon,
    DiscordIcon,
    DocsIcon,
    FlameIcon,
    SatelliteIcon,
    ActivityIcon,
    SwapIcon,
    UserFolderIcon
} from './Icons';

const FooterLink: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
    <div role="link" tabIndex={0} className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">
        <span>{label}</span>
        <div className={`w-1 h-1 rounded-full ${active ? 'bg-[#14F195]' : 'bg-red-500'}`} aria-hidden="true"></div>
    </div>
);

export const Footer: React.FC = () => {
  return (
    <>
      {/* Desktop Footer */}
      <footer className="hidden lg:flex fixed bottom-0 w-full h-9 bg-[#050505] border-t border-white/10 items-center justify-between px-4 z-50 select-none">
          
          {/* Left Section */}
          <div className="flex items-center gap-5">
              {/* Preset Button */}
              <button aria-label="Select Preset 1" className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#23233d] text-[#4F83F2] px-3 py-1 rounded text-[10px] font-bold border border-[#4F83F2]/20 transition-colors">
                  <SettingsIcon size={10} />
                  <span>PRESET 1</span>
              </button>

              {/* Wallet Summary */}
              <div className="flex items-center gap-2 px-3 py-0.5 rounded-full border border-white/10 bg-[#121212] text-[11px] text-white font-medium" role="status" aria-label="Wallet Status">
                  <WalletIcon size={10} className="text-gray-400" />
                  <span>1</span>
                  <SolanaLogo size={10} />
                  <span>0</span>
                  <ChevronDownIcon size={10} className="text-gray-500" />
              </div>

              {/* Settings Cog */}
              <button aria-label="Settings" className="text-gray-500 hover:text-white transition-colors">
                  <SettingsIcon size={12} />
              </button>

              {/* Links Group */}
              <nav aria-label="Footer Links" className="flex items-center gap-4 border-l border-white/10 pl-4 h-5">
                   <FooterLink label="Wallet" />
                   <div role="link" tabIndex={0} className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">
                        <span className="text-white">X</span>
                        <span>Twitter</span>
                        <div className="w-1 h-1 rounded-full bg-red-500" aria-hidden="true"></div>
                   </div>
                   <FooterLink label="Discover" />
                   <FooterLink label="Pulse" />
                   <div role="link" tabIndex={0} className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">
                        <ChartIcon size={10} />
                        <span>PnL</span>
                   </div>
              </nav>
              
              {/* Status Pill */}
              <div className="flex items-center bg-[#121212] rounded-full px-2 py-0.5 border border-white/10 gap-2" role="status">
                   <div className="w-3 h-1.5 rounded-full bg-[#14F195]" aria-label="System Status: Normal"></div>
                   <FlameIcon size={10} className="text-orange-500" />
                   <BoltIcon size={10} className="text-purple-500" />
              </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">
              {/* Prices */}
              <div className="flex items-center gap-4 text-[11px] font-medium border-r border-white/10 pr-4 h-5" aria-label="Market Prices">
                  <div className="flex items-center gap-1.5">
                      <BitcoinIcon size={12} className="text-[#F7931A]" />
                      <span className="text-[#F7931A]">$92.6K</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                      <EthereumIcon size={12} className="text-[#627EEA]" />
                      <span className="text-[#627EEA]">$3048</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                      <SolanaLogo size={12} />
                      <span className="text-[#14F195]">$144.31</span>
                  </div>
              </div>

              {/* Connection Status */}
              <div className="flex items-center gap-1.5 bg-[#064E3B] text-[#14F195] px-2 py-0.5 rounded text-[10px] font-medium border border-[#14F195]/20" role="status">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#14F195] animate-pulse"></div>
                  <span>Connection is stable</span>
              </div>

              {/* Global Selector */}
              <button className="flex items-center gap-1 text-[11px] font-medium text-white cursor-pointer hover:text-gray-300">
                  <span>GLOBAL</span>
                  <ChevronDownIcon size={10} />
              </button>

              {/* Utilities */}
              <div className="flex items-center gap-3 text-gray-400">
                   <button aria-label="Layout" className="hover:text-white transition-colors"><LayoutIcon size={12} /></button>
                   <button aria-label="Notifications" className="hover:text-white transition-colors"><BellIcon size={12} /></button>
                   <button aria-label="Theme" className="hover:text-white transition-colors"><PaletteIcon size={12} /></button>
                   <div className="h-4 w-px bg-white/10"></div>
                   <button aria-label="Discord" className="hover:text-white transition-colors"><DiscordIcon size={12} /></button>
                   <button aria-label="X (Twitter)" className="hover:text-white transition-colors text-[10px] font-bold">X</button>
                   <button aria-label="Documentation" className="hover:text-white transition-colors"><DocsIcon size={12} /></button>
              </div>
          </div>
      </footer>

      {/* Mobile Footer (Bottom Nav) */}
      <nav className="lg:hidden fixed bottom-0 w-full h-16 bg-[#050505] border-t border-white/10 grid grid-cols-5 items-center z-50 pb-safe" aria-label="Mobile Navigation">
           <button className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-300 cursor-pointer">
               <FlameIcon size={20} />
               <span className="text-[10px] font-medium">Trending</span>
           </button>
           <button className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-300 cursor-pointer">
               <SatelliteIcon size={20} />
               <span className="text-[10px] font-medium">Track</span>
           </button>
           <button className="flex flex-col items-center justify-center gap-1 text-white cursor-pointer">
               <ActivityIcon size={20} />
               <span className="text-[10px] font-medium">Pulse</span>
           </button>
           <button className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-300 cursor-pointer">
               <SwapIcon size={20} />
               <span className="text-[10px] font-medium">Perpetuals</span>
           </button>
           <button className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-300 cursor-pointer">
               <UserFolderIcon size={20} />
               <span className="text-[10px] font-medium">Account</span>
           </button>
      </nav>
    </>
  );
};
