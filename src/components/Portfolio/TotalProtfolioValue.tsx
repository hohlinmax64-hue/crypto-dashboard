import {useContext} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";
import {useCrypto} from "../../hooks/useCrypto.ts";
import type {CryptoData} from "../../types/CryptoData.ts";
import {getGroupedAssets} from "../../utility/getGroupedAssets.ts";

const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

export default function TotalProtfolioValue() {
    const contextBouthAssets = useContext(ContextBoughtAsset);

    const { data } = useCrypto<CryptoData[]>(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&x_cg_demo_api_key=${API_KEY}`
    );

    if(!contextBouthAssets) {
        throw new Error('BouthAssets is not defined');
    }
    const {boughtAssetContext} = contextBouthAssets;

    if(!boughtAssetContext) {
        throw new Error('BoughtAssets is not defined');
    }
    const currentGroupedAssets = getGroupedAssets(boughtAssetContext)

    function getInvestedAmount() {
        if(!boughtAssetContext) {
            throw new Error('2 BoughtAssets is not defined');
        }
        const value = boughtAssetContext.reduce((acc, currentValue) => acc + Number(currentValue.price), 0);
        return value
    }
    const investedAmount = getInvestedAmount();

    function getCurrentAssetsValue() {
        const a = currentGroupedAssets.map((currentValue) => {
            const idData = data?.find((currentValueData) => currentValueData.id === currentValue.id);
            return {
                id: currentValue.id,
                amount: currentValue.amount,
                invested: currentValue.totalSum,
                currentPrice: idData?.current_price,
                currency: Number(currentValue.amount) * Number(idData?.current_price),
            }
        });
        return a
    }
    const currentPortfolio = getCurrentAssetsValue().reduce((a, b) => a + Number(b.currency), 0);
    const profitLoss = currentPortfolio - investedAmount

    return (
        <div className='flex justify-between items-center mt-6 mb-7'>
            <div>
                <p className='text-xs font-semibold text-text-muted mb-3'>TOTAL PORTFOLIO VALUE</p>
                <h2 className='text-3xl text-text-white font-bold mb-1.5'>
                    ${currentPortfolio.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                })}</h2>
                <div className='text-xs text-positive font-semibold'
                    style={{color: profitLoss > 0 ? 'var(--color-positive)' : 'var(--color-negative)'}}
                >
                    <p>${profitLoss.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    })}</p>
                </div>
            </div>
            <button className='text-black bg-accent rounded-lg w-[150px] h-[40px]'>+ Add Asset</button>

        </div>
    )
}