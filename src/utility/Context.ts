import {createContext} from "react";
import type {CryptoData} from "../types/CryptoData.ts";
import React from "react";
import type {BouthCoinData} from "../types/BouthCoinData.ts";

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

export const Conetxt  = createContext<ContextCryptoProps | null>(null)
export const ChoisContext = createContext<ContextChoisCoin | null>(null)
export const ContextBoughtAsset = createContext<ContextBoughtAsset | null>(null)
