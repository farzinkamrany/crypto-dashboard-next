import axios, { AxiosInstance } from 'axios';

export type Coin = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  sparkline_in_7d?: { price: number[] };
};

export type MarketChartPoint = [timestamp: number, value: number];

export type MarketChartData = {
  prices: MarketChartPoint[];
  market_caps?: MarketChartPoint[];
  total_volumes?: MarketChartPoint[];
};

export type CoinMeta = {
  id: string;
  name: string;
  symbol: string;
  hashing_algorithm: string | null;
  description: { en: string };
  links: { homepage: string[] };
  image: { small: string };
};

export type VsCurrency = 'usd' | 'eur' | 'irr';

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const COINGECKO = 'https://api.coingecko.com/api/v3';

const useMock = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const apiClient: AxiosInstance = axios.create({
  baseURL: COINGECKO,
  timeout: 10_000,
});

function toApiError(error: unknown, fallback: string): ApiError {
  if (axios.isAxiosError(error)) {
    return new ApiError(
      error.message || fallback,
      error.response?.status
    );
  }
  if (error instanceof Error) {
    return new ApiError(error.message);
  }
  return new ApiError(fallback);
}

export async function fetchCoins(
  vsCurrency: VsCurrency | string = 'usd',
  signal?: AbortSignal
): Promise<Coin[]> {
  if (useMock) {
    const mock = await import('../public/mock/coins.json');
    return mock.default as Coin[];
  }
  try {
    const { data } = await apiClient.get<Coin[]>('/coins/markets', {
      signal,
      params: {
        vs_currency: vsCurrency,
        order: 'market_cap_desc',
        per_page: 50,
        page: 1,
        sparkline: true,
        price_change_percentage: '24h',
      },
    });
    return data;
  } catch (error) {
    throw toApiError(error, 'Failed to fetch market coins');
  }
}

export async function fetchMarketChart(
  coinId: string,
  days = 7,
  vsCurrency: VsCurrency | string = 'usd',
  signal?: AbortSignal
): Promise<MarketChartData> {
  if (useMock) {
    const mock = await import('../public/mock/market_chart.json');
    return mock.default as MarketChartData;
  }
  try {
    const { data } = await apiClient.get<MarketChartData>(
      `/coins/${encodeURIComponent(coinId)}/market_chart`,
      {
        signal,
        params: { vs_currency: vsCurrency, days },
      }
    );
    return data;
  } catch (error) {
    throw toApiError(error, `Failed to fetch market chart for ${coinId}`);
  }
}

export async function fetchCoinMeta(
  coinId: string,
  signal?: AbortSignal
): Promise<CoinMeta> {
  if (useMock) {
    return {
      id: coinId,
      name: coinId,
      symbol: coinId.slice(0, 3).toUpperCase(),
      hashing_algorithm: null,
      description: { en: 'Mock coin for demo.' },
      links: { homepage: ['https://example.com'] },
      image: {
        small:
          'https://assets.coingecko.com/coins/images/1/small/bitcoin.png?1547033579',
      },
    };
  }
  try {
    const { data } = await apiClient.get<CoinMeta>(
      `/coins/${encodeURIComponent(coinId)}`,
      { signal }
    );
    return data;
  } catch (error) {
    throw toApiError(error, `Failed to fetch metadata for ${coinId}`);
  }
}
