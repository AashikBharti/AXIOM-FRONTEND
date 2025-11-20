import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  highlight?: boolean;
}

export interface IconProps {
  className?: string;
  size?: number;
  fill?: string;
  stroke?: string;
}

export interface TokenData {
  id: string;
  name: string;
  ticker: string;
  image: string;
  time: string;
  marketCap: number;
  volume: number;
  transactions: number;
  liquidity: number;
  holders: number;
  badges: string[];
  percentages: {
    dev: number;
    top10: number;
    burn: number;
    vol: number;
    misc: number;
  };
  priceChange: number;
  status: 'new' | 'final' | 'migrated';
  curvePercentage: number;
}