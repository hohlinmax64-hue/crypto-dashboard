import type {PortfolioHistory} from "../types/PortfolioHistory.ts";
import type {GroupedAsset} from "../types/GroupedAsset.ts";
import type {HistoricalCoinData} from "../types/historyValueCoin.ts";

export function calculatorPortfolio(groupedAssets: GroupedAsset[], historuPriceAssets: HistoricalCoinData[] | undefined): PortfolioHistory[] {
    const map = new Map<number, number>();

    groupedAssets.forEach((asset) => {
        const assetId = asset.id

        const historyAssets = historuPriceAssets?.find((asset) => asset.id === assetId)

        const amounts = asset.amount
        const history = historyAssets?.history

        const b = history?.map((item) => ({
            timestamp: item[0],
            totalValue: Number(amounts) * item[1],
        }));
        b?.forEach((item) => {
            const currentValue = map.get(item.timestamp) ?? 0

            map.set(
                item.timestamp,
                currentValue + item.totalValue
            );
        })
    })
    const result: PortfolioHistory[] = Array.from(map, ([timestamp, totalValue]) => ({
        timestamp,
        totalValue
    }))
    return result.sort((a, b) => a.timestamp - b.timestamp);
}
