import AppRoutes from "./components/AppRoutes/AppRoutes.tsx";
import {useCrypto} from "./hooks/useCrypto.ts";
import {useEffect, useState} from "react";
import type {CryptoData} from "./types/CryptoData.ts";
import {
    AppContext, BalanceContext,
    ChoisContext,
    Conetxt,
    ContextBoughtAsset, ContextFavoriteAsset,
    ContextHistoryBoughtAsset
} from './utility/Context.ts'
import type {BouthCoinData} from "./types/BouthCoinData.ts";
import type {PortfolioHistory} from "./types/PortfolioHistory.ts";

const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;
console.log("API KEY:", API_KEY);
console.log("ENV:", import.meta.env.MODE);

function App(){
    const [balance, setBalance] = useState<number>(10000)
    // добавление избранных монет
    const [favoriteAssets, setFavoriteAssets] = useState<Set<CryptoData>>(() => {
        const saved = localStorage.getItem('keyFavoriteAssets')
        return saved ? new Set(JSON.parse(saved)) : new Set();
    });
    //история купленых монет
    const [historyBoughtAsset, setHistoryBoughtAsset] = useState<PortfolioHistory[]>(() => {
        const saved = localStorage.getItem('keyHistoryBoughtAsset')
        return saved ? JSON.parse(saved) : [];
    });
    // купленых монет
    const [boughtAsset, setBoughtAsset] = useState<BouthCoinData[]>(() => {
        const saved = localStorage.getItem('keyBoughtAsset')
        return saved ? JSON.parse(saved) : [];
    });
    // получение монет
    const [cryptoData, setCryptoData] = useState<CryptoData | undefined>();
    // выбранные монеты для покупки
    const [cryptoDataChoose, setCryptoDataChoose] = useState<CryptoData | undefined>();
    // запрос на апи
    const {data} = useCrypto<CryptoData[]>(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&x_cg_demo_api_key=${API_KEY}`
    );

    // для филтра по выбраному периоду
    function infoPortfolioChart(id: string){
        const chartData = data?.find((item) => item.id === id);
        setCryptoData(chartData);
    }

    function choisCoun(id: string) {
        const result = data?.find((item) => item.id === id);
        console.log(result)
        setCryptoDataChoose(result)
    }

    useEffect(() => {
        localStorage.setItem('keyFavoriteAssets', JSON.stringify(Array.from(favoriteAssets)));
    }, [favoriteAssets])

    useEffect(() => {
        localStorage.setItem('keyHistoryBoughtAsset', JSON.stringify(historyBoughtAsset));
    }, [historyBoughtAsset])

    useEffect(() => {
        localStorage.setItem('keyBoughtAsset', JSON.stringify(boughtAsset));
    }, [boughtAsset]);

  return (
      <>
          <AppContext.Provider value={{
              favoriteAssets, historyBoughtAsset, boughtAsset
          }}
          >
            <Conetxt.Provider value={{cryptoData, infoPortfolioChart}}>
                <BalanceContext.Provider value={{balance, setBalance}}>
                    <ChoisContext.Provider value={{
                        cryptoChois: cryptoDataChoose,
                        choisCoinById: choisCoun}}>
                        <ContextBoughtAsset.Provider value={{
                            boughtAssetContext: boughtAsset,
                            setBoughtAssetContext: setBoughtAsset,
                        }}>
                            <ContextHistoryBoughtAsset.Provider value={{
                                historyBoughtAssetContext: historyBoughtAsset,
                                setHistoryBoughtAssetContext: setHistoryBoughtAsset,
                            }} >
                                <ContextFavoriteAsset.Provider value={{
                                    favoriteAssets: favoriteAssets,
                                    setFavoriteAssets: setFavoriteAssets
                                }}>
                                    <AppRoutes />
                                </ContextFavoriteAsset.Provider>
                            </ContextHistoryBoughtAsset.Provider>
                        </ContextBoughtAsset.Provider>
                    </ChoisContext.Provider>
                </BalanceContext.Provider>
            </Conetxt.Provider>
          </AppContext.Provider>
      </>
  )
}

export default App