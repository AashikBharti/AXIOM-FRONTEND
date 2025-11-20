import { TokenData } from '../types';

export const generateToken = (id: string, status: 'new' | 'final' | 'migrated'): TokenData => {
    const names = ['GEMINI', 'CPISS', 'SACHI', 'TTC', 'ENVY', 'FIST', 'TDOGE', 'wifmas', 'Pump1', 'MON', 'MTXMAX', 'CHAD', '4biz', 'LILPEPE', 'proof', 'BOLD', 'SWIMWIF'];
    const tickers = ['GEM', 'CAT', 'SACHI', 'TITTIE', 'ENVY', 'FIST', 'TRUMP', 'WIF', 'PUMP', 'MON', 'MAX', 'CHAD', 'BIZ', 'PEPE', 'PROOF', 'BOLD', 'SWIM'];
    const idx = Math.floor(Math.random() * names.length);
    
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

    // Final stretch tokens usually have high curve percentage (80-99%)
    const isFinal = status === 'final';
    const curvePercentage = isFinal ? 80 + Math.random() * 19 : Math.floor(Math.random() * 60);

    return {
        id,
        name: names[idx],
        ticker: tickers[idx],
        image: randomColor,
        time: `${Math.floor(Math.random() * 59)}s`,
        marketCap: Math.random() * 100000 + 1000,
        volume: Math.random() * 50000,
        transactions: Math.floor(Math.random() * 500),
        liquidity: Math.random() * 5,
        holders: Math.floor(Math.random() * 200),
        badges: Math.random() > 0.5 ? ['rocket', 'web', 'crown'] : ['web', 'shield'],
        percentages: {
            dev: Math.floor(Math.random() * 100),
            top10: Math.floor(Math.random() * 100),
            burn: Math.floor(Math.random() * 100),
            vol: Math.floor(Math.random() * 100),
            misc: Math.floor(Math.random() * 100),
        },
        priceChange: Math.random() > 0.3 ? 1 : -1,
        status,
        curvePercentage
    };
};

export const updateTokenData = (prev: TokenData[]): TokenData[] => {
    return prev.map(token => ({
        ...token,
        marketCap: token.marketCap * (1 + (Math.random() * 0.02 - 0.01)),
        volume: token.volume + Math.random() * 500,
        time: `${Math.max(0, parseInt(token.time) + (Math.random() > 0.5 ? 1 : 0))}s`,
        transactions: token.transactions + (Math.random() > 0.7 ? 1 : 0),
        priceChange: Math.random() > 0.2 ? 1 : -1,
        curvePercentage: Math.min(100, token.curvePercentage + (Math.random() > 0.8 ? 0.5 : 0))
    }));
};