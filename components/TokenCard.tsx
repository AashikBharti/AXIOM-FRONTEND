
import React from 'react';
import { Card } from './ui/card';
import { TokenData } from '../types';
import { TokenCardImage } from './TokenCardImage';
import { TokenCardContent } from './TokenCardContent';

export const TokenCard = React.memo<{ data: TokenData }>(({ data }) => {
  return (
      <article>
        <Card className="bg-card hover:bg-accent/50 border-transparent hover:border-border transition-all cursor-pointer group relative overflow-hidden rounded-lg p-0">
          <div className="p-2.5 flex gap-3">
            {/* Highlight line on left */}
            <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full ${data.priceChange > 0 ? 'bg-emerald-500' : 'bg-destructive'}`}></div>

            <TokenCardImage 
              name={data.name} 
              ticker={data.ticker} 
              image={data.image} 
            />

            <TokenCardContent data={data} />
          </div>
        </Card>
      </article>
  );
});

TokenCard.displayName = 'TokenCard';
