import {createContext} from "react";
import type {CryptoData} from "../types/CryptoData.ts";
import React from "react";
import type {BouthCoinData} from "../types/BouthCoinData.ts";
import type {PortfolioHistory} from "../types/PortfolioHistory.ts";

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

interface ContextFavoriteAsset {
    favoriteAssets: Set<CryptoData>;
    setFavoriteAssets: React.Dispatch<React.SetStateAction<Set<CryptoData>>>;
}

interface AppContextType {
    favoriteAssets: Set<CryptoData>;
    historyBoughtAsset: PortfolioHistory[],
    boughtAsset: BouthCoinData[]
}

interface BalanceContext {
    balance: number;
    setBalance: React.Dispatch<React.SetStateAction<number>>;
}

export const Conetxt  = createContext<ContextCryptoProps | null>(null)
export const ChoisContext = createContext<ContextChoisCoin | null>(null)
export const ContextBoughtAsset = createContext<ContextBoughtAsset | null>(null)
export const ContextHistoryBoughtAsset = createContext<ContextHistoryBoughtAsset | null>(null)
export const ContextFavoriteAsset = createContext<ContextFavoriteAsset | null>(null)
export const AppContext = createContext<AppContextType | null>(null)
export const BalanceContext = createContext<BalanceContext | null>(null)