import React from 'react';
import { TokenData } from '../types';
import { TokenCard } from './TokenCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { BoltIcon, BnbLogo, SettingsIcon } from './Icons';

interface MobileTokenViewProps {
  newPairs: TokenData[];
  finalStretch: TokenData[];
  migrated: TokenData[];
  activeTab: string;
  setActiveTab: (val: string) => void;
}

export const MobileTokenView: React.FC<MobileTokenViewProps> = ({ 
  newPairs, 
  finalStretch, 
  migrated, 
  activeTab, 
  setActiveTab 
}) => {
  return (
    <div className="lg:hidden flex-1 overflow-y-auto custom-scrollbar bg-background">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            
            {/* Sticky Mobile Header/Controls */}
            <div className="sticky top-0 z-30 bg-background px-3 py-3 border-b border-border">
                <div className="flex items-center justify-between mb-0">
                    
                    {/* Left Icons - Segmented Style */}
                    <div className="flex items-center bg-secondary/50 border border-border rounded-full p-0.5 h-8 shadow-sm">
                         <div className="flex items-center gap-1.5 px-2.5 h-full text-muted-foreground border-r border-border/50">
                            <BoltIcon size={12} className="text-muted-foreground" />
                            <span className="text-xs font-bold">0</span>
                        </div>
                        <div className="px-2.5 h-full flex items-center justify-center">
                             <BnbLogo size={12} className="text-[#F3BA2F]" />
                        </div>
                    </div>

                    {/* Center Tabs */}
                    <TabsList className="bg-transparent p-0 gap-1">
                         <TabsTrigger value="new" className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-foreground text-muted-foreground data-[state=active]:shadow-none font-medium px-2 py-1">
                            New Pairs
                         </TabsTrigger>
                         <TabsTrigger value="final" className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-foreground text-muted-foreground data-[state=active]:shadow-none font-medium px-2 py-1">
                            Final Stretch
                         </TabsTrigger>
                         <TabsTrigger value="migrated" className="data-[state=active]:bg-secondary data-[state=active]:text-foreground text-muted-foreground rounded-full px-3 py-1 font-medium">
                            Migrated
                         </TabsTrigger>
                    </TabsList>

                    {/* Right Settings Pill */}
                    <div className="flex items-center bg-secondary/50 border border-border rounded-full p-0.5 h-8 px-2 gap-1">
                        <span className="text-[10px] font-bold text-[#4F83F2]">P1</span>
                        <SettingsIcon size={12} className="text-muted-foreground" />
                    </div>

                </div>
            </div>

            <div className="flex flex-col gap-2 p-2">
                 <TabsContent value="new" className="mt-0 space-y-2">
                    {newPairs.map(token => <TokenCard key={token.id} data={token} />)}
                 </TabsContent>
                 <TabsContent value="final" className="mt-0 space-y-2">
                    {finalStretch.map(token => <TokenCard key={token.id} data={token} />)}
                 </TabsContent>
                 <TabsContent value="migrated" className="mt-0 space-y-2">
                    {migrated.map(token => <TokenCard key={token.id} data={token} />)}
                 </TabsContent>
            </div>
        </Tabs>
    </div>
  );
};
