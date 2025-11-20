import React from 'react';
import { TokenData } from '../types';
import { TokenCard } from './TokenCard';
import { ColumnHeader } from './ColumnHeader';

interface TokenListColumnProps {
  title: string;
  data: TokenData[];
}

export const TokenListColumn: React.FC<TokenListColumnProps> = ({ title, data }) => {
  return (
    <div className="flex flex-col h-full min-h-0">
        <div className="px-5 py-4 bg-background z-10 border-b border-border shrink-0">
            <ColumnHeader title={title} count={data.length} />
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 custom-scrollbar">
            {data.map(token => (
                <TokenCard key={token.id} data={token} />
            ))}
        </div>
    </div>
  );
};
