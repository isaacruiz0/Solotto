/**
 * Formats a number as currency using the Internationalization API
 * @param amount - The amount to format
 * @param locale - The locale for formatting (default: 'en-US')
 * @param currency - The currency code (default: 'USD')
 * @returns Formatted currency string
 */
export function formatToDollars(amount: number | string, locale = 'en-US', currency = 'USD'): string {
  if (typeof amount !== 'number') {
    // Attempt to convert if it's a string, or throw an error for other types
    const parsedAmount = parseFloat(amount as string);
    if (isNaN(parsedAmount)) {
      console.warn("formatToDollars: Input is not a valid number. Returning original input.");
      return amount as string; // Return original input if it cannot be parsed
    }
    amount = parsedAmount;
  }

  // Use the Internationalization API (Intl.NumberFormat) for robust formatting
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2, // Ensure at least two decimal places
    maximumFractionDigits: 2, // Limit to two decimal places
  }).format(amount as number);
}

/**
 * Simple currency formatter for basic use cases
 * @param n - The number to format
 * @returns Formatted currency string
 */
export function fmt(n: number): string {
  return '$' + (isNaN(n) ? '0' : n.toLocaleString(undefined, { maximumFractionDigits: 2 }));
}

/**
 * Calculates the creator fee percentage based on the given market capitalization.
 * @param marketCap - The market capitalization in USD
 * @returns The creator fee percentage as a decimal (e.g., 0.0095 for 0.95%)
 */
export function getCreatorFeePercentage(marketCap: number): number {
  if (marketCap >= 20_000_000) { // $20M+ MC
    return 0.0005; // 0.05%
  } else if (marketCap >= 10_000_000) { // ~$10M MC
    return 0.0030; // 0.30%
  } else if (marketCap >= 1_000_000) { // ~$1M MC
    return 0.0075; // 0.75%
  } else if (marketCap >= 100_000) { // ~$100k MC
    return 0.0095; // 0.95%
  } else {
    // Default for market caps below $100k, assuming it's 0.95% or a similar base rate.
    return 0.0095; // Assuming 0.95% for < $100k as well.
  }
}

/**
 * Calculates the prize pool based on weekly volume, market cap, and a fixed prize pool percentage.
 * Prize Pool = (Weekly Volume × Creator Fee%) × 70%
 * @param weeklyVolume - The total trading volume for the week
 * @param marketCap - The current market capitalization in USD
 * @returns The calculated prize pool
 */
export function calculatePrizePool(weeklyVolume: number, marketCap: number): number {
  const creatorFeePercentage = getCreatorFeePercentage(marketCap);
  const prizePoolPercentage = 0.70; // 70% of the creator fee goes to the prize pool

  const prizePool = (weeklyVolume * creatorFeePercentage) * prizePoolPercentage;
  return prizePool;
}

/**
 * Calculates the date of the most recent Monday.
 * @returns The date in 'YYYY-MM-DD' format
 */
export function getMondayOfCurrentWeek(): string {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  // Calculate days to subtract to get to Monday
  // If today is Monday (1), subtract 0. If Tuesday (2), subtract 1. If Sunday (0), subtract 6.
  const daysToSubtract = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  today.setDate(today.getDate() - daysToSubtract);

  // Format the date to YYYY-MM-DD
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Fetches live stats from DexScreener API
 * @param tokenAddress - The token address to fetch data for
 * @returns Promise with market cap and 24h volume
 */
export async function fetchLiveStats(tokenAddress: string): Promise<{ marketCap: number; volume24h: number } | null> {
  try {
    const response = await fetch(`https://api.dexscreener.com/token-pairs/v1/solana/${tokenAddress}`, {
      method: 'GET',
      headers: {
        "Accept": "*/*"
      }
    });
    
    const data = await response.json();
    const marketCap = data[0]?.marketCap || 0;
    const volume24h = data[0]?.volume?.h24 || 0;
    
    return { marketCap, volume24h };
  } catch (error) {
    console.error('Error fetching live stats:', error);
    return null;
  }
}

/**
 * Fetches the weekly volume for a given pool starting from the most recent Monday.
 * @param poolAddress - The address of the pool
 * @returns Promise that resolves to the total weekly volume, or null if an error occurs
 */
export async function getWeeklyVolume(poolAddress: string): Promise<number | null> {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-API-Key': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6ImNmYmEyYzk1LTFkZjYtNDJjYS04NDI4LWE5OGQwZGZlNDIyNyIsIm9yZ0lkIjoiNDcwMTk3IiwidXNlcklkIjoiNDgzNzA0IiwidHlwZUlkIjoiYTVlN2IwZDItMTYxYi00N2M4LWFmNTYtNzZjZTEzZDBjODQ4IiwidHlwZSI6IlBST0pFQ1QiLCJpYXQiOjE3NTc1MzAxMjUsImV4cCI6NDkxMzI5MDEyNX0.OJXRfoc8wM0ZLECP5RlrUQPdDiZBgGs2S_LSGwAYMg8'
    },
  };

  try { 
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const toDate = tomorrow.toISOString().split('T')[0];
    const fromDate = getMondayOfCurrentWeek();
    const url = `https://solana-gateway.moralis.io/token/mainnet/pairs/${poolAddress}/ohlcv?timeframe=1w&currency=usd&fromDate=${fromDate}&toDate=${toDate}&limit=1`;
    const res = await fetch(url, options);
    const data = await res.json();
    const volume = parseInt(data?.result?.[0]?.volume ?? '0');
    console.log(data)
    return volume;
  } catch(err) {
    console.error('Error fetching weekly volume:', err);
    return null;
  }
}

/**
 * Calculates countdown to next Sunday at 5pm
 * @returns Object with days, hours, minutes, seconds until next Sunday 5pm
 */
export function calculateCountdown(): { days: number; hours: number; minutes: number; seconds: number } {
  const now = new Date();
  const nextSunday = new Date();

  // Calculate days until next Sunday (0 = Sunday)
  const daysUntilSunday = (7 - now.getDay()) % 7;
  const isSunday = now.getDay() === 0;
  const isPast5PM = isSunday && now.getHours() >= 17;

  if (isSunday && !isPast5PM) {
    // It's Sunday but before 5pm, so next Sunday is today
    nextSunday.setHours(17, 0, 0, 0);
  } else {
    // Next Sunday
    nextSunday.setDate(now.getDate() + (daysUntilSunday === 0 ? 7 : daysUntilSunday));
    nextSunday.setHours(17, 0, 0, 0);
  }

  const timeDiff = nextSunday.getTime() - now.getTime();

  if (timeDiff <= 0) {
    // If we've passed the target time, set to next Sunday
    nextSunday.setDate(nextSunday.getDate() + 7);
    const newTimeDiff = nextSunday.getTime() - now.getTime();
    return formatTimeDiff(newTimeDiff);
  } else {
    return formatTimeDiff(timeDiff);
  }
}

/**
 * Formats time difference into days, hours, minutes, seconds
 * @param timeDiff - Time difference in milliseconds
 * @returns Object with formatted time components
 */
function formatTimeDiff(timeDiff: number): { days: number; hours: number; minutes: number; seconds: number } {
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}
