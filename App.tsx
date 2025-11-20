import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TokenData } from './types';
import { generateToken, updateTokenData } from './lib/mockData';
import { TokenListColumn } from './components/TokenListColumn';
import { MobileTokenView } from './components/MobileTokenView';

function App() {
  const [newPairs, setNewPairs] = useState<TokenData[]>([]);
  const [finalStretch, setFinalStretch] = useState<TokenData[]>([]);
  const [migrated, setMigrated] = useState<TokenData[]>([]);
  const [activeTab, setActiveTab] = useState('migrated');

  // Initialize Data
  useEffect(() => {
    setNewPairs(Array.from({ length: 20 }).map((_, i) => generateToken(`n-${i}`, 'new')));
    setFinalStretch(Array.from({ length: 20 }).map((_, i) => generateToken(`f-${i}`, 'final')));
    setMigrated(Array.from({ length: 20 }).map((_, i) => generateToken(`m-${i}`, 'migrated')));
  }, []);

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
        setNewPairs(prev => updateTokenData(prev));
        setFinalStretch(prev => updateTokenData(prev));
        setMigrated(prev => updateTokenData(prev));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white overflow-hidden flex flex-col">
      <Header />
      
      {/* Main Content Wrapper */}
      <main className="flex-1 pt-16 lg:pt-[160px] pb-16 lg:pb-9 h-full overflow-hidden flex flex-col">
        
        {/* Mobile View: Tabs and List */}
        <MobileTokenView 
            newPairs={newPairs} 
            finalStretch={finalStretch} 
            migrated={migrated} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
        />

        {/* Desktop Grid View: 3 Columns with independent scroll */}
        <div className="hidden lg:grid grid-cols-3 h-full divide-x divide-border max-w-[1920px] w-full mx-auto">
            <TokenListColumn title="New Pairs" data={newPairs} />
            <TokenListColumn title="Final Stretch" data={finalStretch} />
            <TokenListColumn title="Migrated" data={migrated} />
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default App;
