import {createContext} from "react";
import type {CryptoData} from "../types/CryptoData.ts";
import React from "react";
import type {BouthCoinData} from "../types/BouthCoinData.ts";
import type {PortfolioHistory} from "../types/PortfolioHistory.ts";
import type {PortfolioPeriod} from "../types/PortfolioPeriod.ts";

export interface ContextCryptoProps {
    cryptoData: CryptoData | undefined;
    infoPortfolioChart: (id: string) => void;
}

interface ContextChoisCoin {
    cryptoChois: CryptoData | undefined;
    choisCoinById: (id: string) => void;
}

interface ContextBoughtAsset {
    boughtAssetContext: BouthCoinData[] | undefined;
    setBoughtAssetContext: React.Dispatch<React.SetStateAction<BouthCoinData[]>>;
}

interface ContextHistoryBoughtAsset {
    historyBoughtAssetContext: PortfolioHistory[] | undefined;
    setHistoryBoughtAssetContext: React.Dispatch<React.SetStateAction<PortfolioHistory[]>>;
}

interface ContextHistoryPeriod {
    periodPortfolioHistory: PortfolioPeriod
    setPeriodPortfolioHistory: React.Dispatch<React.SetStateAction<PortfolioPeriod>>;
}

interface ContextFavoriteAsset {
    favoriteAssets: Set<CryptoData>;
    setFavoriteAssets: React.Dispatch<React.SetStateAction<Set<CryptoData>>>;
}

export const Conetxt  = createContext<ContextCryptoProps | null>(null)
export const ChoisContext = createContext<ContextChoisCoin | null>(null)
export const ContextBoughtAsset = createContext<ContextBoughtAsset | null>(null)
export const ContextHistoryBoughtAsset = createContext<ContextHistoryBoughtAsset | null>(null)
export const ContextHistoryPeriod = createContext<ContextHistoryPeriod | null>(null)
export const ContextFavoriteAsset = createContext<ContextFavoriteAsset | null>(null)