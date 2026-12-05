import type {GroupedAsset} from "../types/GroupedAsset.ts";
import {useQueries} from "@tanstack/react-query";
import {fetcher} from "./fetcher.ts";
import type {HistoricalCoinData} from "../types/historyValueCoin.ts";
import {calculatorPortfolio} from "../utility/PortfolioCalculator.ts";
import type {MarketChartResponse} from "../types/MarketChartResponse.ts";


const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

export function usePortfolioHistory(list: GroupedAsset[], days: number) {
    const results = useQueries({
        queries: list.map((item) => ({
            queryKey: ['coinId', item.id, days],
            queryFn: () => fetcher<MarketChartResponse>(
                `https://api.coingecko.com/api/v3/coins/${item.id}/market_chart?vs_currency=usd&days=${days}&x_cg_demo_api_key=${API_KEY}`            ),
            staleTime: 5 * 60 * 1000,
            enabled: Boolean(item.id),
            retry: false
        })),
    })

    const isError = results.some((result) => result.isError)
    const isLoading = results.some((result) => result.isLoading);

    const hasUndefinedData = results.some((result) => result.data === undefined);
    
    const historicalAssets: HistoricalCoinData[] = results.map(
        (result, index) => ({
            id: list[index].id,
            history: result.data?.prices ?? []
        })
    );

    const portfolioHistory = !isLoading && !isError && !hasUndefinedData
        ? calculatorPortfolio(list, historicalAssets)
        : [];

    return {
        portfolioHistory,
        isLoading,
        isError,
    };
}