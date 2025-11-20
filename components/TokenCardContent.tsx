
import React from 'react';
import { TokenData } from '../types';
import { 
    CopyIcon, RocketIcon, GlobeIcon, UsersIcon, ShieldIcon, 
    CrownIcon, TargetIcon, GhostIcon, BoltIcon 
} from './Icons';
import { Badge } from './ui/badge';

const formatNumber = (num: number) => {
  if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
  if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
  return `$${num.toFixed(0)}`;
};

export const TokenCardContent: React.FC<{ data: TokenData }> = ({ data }) => {
  return (
    <div className="flex-1 min-w-0 flex justify-between gap-2">
            
        {/* Left Column: Identity & Safety */}
        <div className="flex flex-col justify-between min-w-0 flex-1 gap-1">
            
            {/* Header: Name & Ticker */}
            <div className="flex items-center gap-1.5 overflow-hidden">
                <h3 className="text-sm font-bold text-foreground truncate leading-tight max-w-[100px]">{data.name}</h3>
                <span className="text-xs text-muted-foreground truncate shrink-0">{data.ticker}</span>
                <CopyIcon size={12} className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0" />
            </div>

            {/* SubHeader: Time & Badges */}
            <div className="flex items-center gap-2 text-xs">
                <span className={`font-medium ${data.status === 'new' ? 'text-[#14F195]' : 'text-muted-foreground'}`}>
                    {data.time}
                </span>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  {data.badges.includes('rocket') && <RocketIcon size={12} className="text-orange-400" />}
                  {data.badges.includes('web') && <GlobeIcon size={12} className="text-blue-400" />}
                  <div className="flex items-center gap-0.5">
                        <UsersIcon size={12} />
                        <span className="text-[10px] font-medium">{data.holders}</span>
                  </div>
                  {data.badges.includes('crown') && <CrownIcon size={12} className="text-yellow-500" />}
                </div>
            </div>

            {/* Safety Percentages (Bottom Left) */}
            <div className="flex items-center gap-2 text-[10px] font-bold mt-1">
                <div className="flex items-center gap-0.5 text-red-500" title="Dev Holding">
                    <UsersIcon size={10} />
                    <span>{data.percentages.dev}%</span>
                </div>
                <div className="flex items-center gap-0.5 text-[#14F195]" title="Top 10">
                    <ShieldIcon size={10} />
                    <span>{data.percentages.top10}%</span>
                </div>
                <div className="flex items-center gap-0.5 text-orange-500" title="Burned">
                    <TargetIcon size={10} />
                    <span>{data.percentages.burn}%</span>
                </div>
                <div className="flex items-center gap-0.5 text-[#14F195]" title="Volume">
                    <GhostIcon size={10} />
                    <span>{data.percentages.vol}%</span>
                </div>
            </div>
        </div>

        {/* Right Column: Market Metrics & Actions */}
        <div className="flex flex-col items-end justify-between gap-0.5 shrink-0">
            
            {/* MC & Volume */}
            <div className="flex flex-col items-end gap-0.5">
                <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground font-medium">MC</span>
                    <span className={`text-xs font-bold ${data.priceChange > 0 ? 'text-[#14F195]' : 'text-red-500'}`}>
                        {formatNumber(data.marketCap)}
                    </span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground font-medium">V</span>
                    <span className="text-xs font-medium text-foreground">{formatNumber(data.volume)}</span>
                </div>
            </div>

            {/* Liquidity / TX / Curve Progress */}
            <div className="flex flex-col items-end gap-1 w-full">
                 <div className="flex items-center gap-1.5 text-[10px] font-medium">
                    <span className="text-[#4F83F2]">F <span className="text-white">{data.liquidity.toFixed(1)}</span></span>
                    <span className="text-muted-foreground">TX <span className="text-white">{data.transactions}</span></span>
                </div>
                
                {/* Bonding Curve Progress Bar (Right Aligned) */}
                <div className="w-24 h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div 
                        className={`h-full rounded-full ${data.curvePercentage > 90 ? 'bg-gradient-to-r from-orange-500 to-red-500 animate-pulse' : 'bg-[#14F195]'}`} 
                        style={{ width: `${data.curvePercentage}%` }}
                    ></div>
                </div>
            </div>

            {/* Quick Buy Button */}
            <div className="mt-1">
                 <Badge variant="default" className="h-5 rounded-full px-2.5 py-0 text-[10px] font-bold gap-1 bg-[#4F83F2] hover:bg-[#4F83F2]/90 text-white border-0 shadow-[0_0_10px_rgba(79,131,242,0.3)] cursor-pointer">
                    <BoltIcon size={10} className="fill-current" />
                    0 BNB
                </Badge>
            </div>

        </div>
    </div>
  );
};
