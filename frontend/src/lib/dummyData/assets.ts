export interface Asset {
  symbol: string;
  name: string;
  type: 'STOCK' | 'CRYPTO' | 'FOREX' | 'COMMODITY';
  category: string;
}

export const DUMMY_ASSETS: Asset[] = [
  // Stocks
  { symbol: 'AAPL', name: 'Apple Inc.', type: 'STOCK', category: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', type: 'STOCK', category: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', type: 'STOCK', category: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', type: 'STOCK', category: 'Consumer' },
  { symbol: 'TSLA', name: 'Tesla Inc.', type: 'STOCK', category: 'Automotive' },
  { symbol: 'NVDA', name: 'Nvidia Corp.', type: 'STOCK', category: 'Hardware' },
  { symbol: 'META', name: 'Meta Platforms Inc.', type: 'STOCK', category: 'Technology' },
  { symbol: 'NFLX', name: 'Netflix Inc.', type: 'STOCK', category: 'Entertainment' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', type: 'STOCK', category: 'Banking' },
  { symbol: 'V', name: 'Visa Inc.', type: 'STOCK', category: 'Finance' },
  
  // Crypto
  { symbol: 'BTC/USD', name: 'Bitcoin', type: 'CRYPTO', category: 'Currency' },
  { symbol: 'ETH/USD', name: 'Ethereum', type: 'CRYPTO', category: 'Platform' },
  { symbol: 'SOL/USD', name: 'Solana', type: 'CRYPTO', category: 'Platform' },
  { symbol: 'BNB/USD', name: 'Binance Coin', type: 'CRYPTO', category: 'Exchange' },
  { symbol: 'XRP/USD', name: 'Ripple', type: 'CRYPTO', category: 'Payments' },
  
  // Forex
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', type: 'FOREX', category: 'Major' },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', type: 'FOREX', category: 'Major' },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', type: 'FOREX', category: 'Major' },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', type: 'FOREX', category: 'Major' },
  { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', type: 'FOREX', category: 'Major' },
  
  // Commodities
  { symbol: 'GOLD', name: 'Gold Spot', type: 'COMMODITY', category: 'Metals' },
  { symbol: 'SILVER', name: 'Silver Spot', type: 'COMMODITY', category: 'Metals' },
  { symbol: 'OIL', name: 'WTI Crude Oil', type: 'COMMODITY', category: 'Energy' },
  { symbol: 'NATGAS', name: 'Natural Gas', type: 'COMMODITY', category: 'Energy' },
  { symbol: 'COPPER', name: 'Copper Spot', type: 'COMMODITY', category: 'Metals' },
];
