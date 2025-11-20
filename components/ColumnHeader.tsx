import React from 'react';
import { BoltIcon, BnbLogo, FilterIcon } from './Icons';
import { Button } from './ui/button';

interface ColumnHeaderProps {
  title: string;
  count: number;
}

export const ColumnHeader: React.FC<ColumnHeaderProps> = ({ title, count }) => (
    <div className="flex items-center justify-between w-full h-9">
        <h2 className="text-base font-medium text-foreground pl-1">{title}</h2>
        
        <div className="flex items-center gap-2">
            {/* Segmented Control Pill */}
            <div className="flex items-center bg-secondary/50 border border-border rounded-full p-0.5 h-8 shadow-sm">
                
                {/* Count Segment */}
                <div className="flex items-center gap-1.5 px-2.5 h-full text-muted-foreground border-r border-border/50">
                    <BoltIcon size={12} className="text-muted-foreground" />
                    <span className="text-xs font-bold">{count}</span>
                </div>

                {/* BNB Segment */}
                <div className="px-2.5 h-full border-r border-border/50 flex items-center justify-center">
                     <BnbLogo size={12} className="text-[#F3BA2F]" />
                </div>

                {/* Toggles Segment */}
                <div className="flex items-center gap-2 px-2.5 h-full text-[10px] font-bold">
                    <span className="text-[#4F83F2] cursor-pointer hover:text-[#4F83F2]/80">P1</span>
                    <span className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors">P2</span>
                    <span className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors">P3</span>
                </div>
            </div>

            {/* Filter Icon */}
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-full">
                <FilterIcon size={14} />
            </Button>
        </div>
    </div>
);
