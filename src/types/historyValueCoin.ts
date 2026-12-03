


export type HistoryValueCoin = [number, number]
export type HistoryData = HistoryValueCoin[]
export interface HistoricalCoinData {
    id: string,
    history: HistoryData,
}