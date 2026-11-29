import {useContext} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";
import {useCrypto} from "../../hooks/useCrypto.ts";
import type {CryptoData} from "../../types/CryptoData.ts";

export default function TotalProtfolioValue() {
    const contextBouthAssets = useContext(ContextBoughtAsset);
    const { data } = useCrypto<CryptoData[]>(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&price_change_percentage=24h,7d,30d,1y&sparkline=true'
    );

    if(!contextBouthAssets) {
        throw new Error('BouthAssets is not defined');
    }
    const {boughtAssetContext} = contextBouthAssets;

    function getInvestedAmount() {
        if(!boughtAssetContext) {
            throw new Error('2 BoughtAssets is not defined');
        }
        const value = boughtAssetContext.reduce((acc, currentValue) => acc + Number(currentValue.price), 0);
        return value
    }
    const investedAmount = getInvestedAmount();

    function getGroupedAssets() {
        if(!boughtAssetContext) {
            throw new Error('2 BoughtAssets is not defined');
        }

        const getId = boughtAssetContext.map((currentValue) => ({
            id: currentValue.id,
            amount: currentValue.amount,
            totalSum: currentValue.price,
            currenPrice: currentValue.current_price
        }));

        const idCoins = [...new Set(getId.map((currentValue) => currentValue.id))]
        const grouped = idCoins.map((coinId) => {
            const filteredId = getId.filter((coin) => coin.id === coinId);
            return filteredId;
        });
        const total = grouped.map((grouped) => {
            const id = grouped.find((currentValue) => currentValue.id)?.id;
            const amount = grouped.reduce((a, b) => a + Number(b.amount), 0);
            const totalPrice = grouped.reduce((a, b) => a + Number(b.totalSum), 0);
            return {id, amount, totalPrice}
        })
        return total;
    }
    

    function getCurrentAssetsValue() {
        const a = getGroupedAssets().map((currentValue) => {
            const idData = data?.find((currentValueData) => currentValueData.id === currentValue.id);
            return {
                id: currentValue.id,
                amount: currentValue.amount,
                invested: currentValue.totalPrice,
                currentPrice: idData?.current_price,
                currency: currentValue.amount * idData?.current_price,
            }
        });
        return a
    }

    const currentPortfolioValue = getCurrentAssetsValue().reduce((a, b) => a + Number(b.currency), 0);
    const profitLoss = currentPortfolioValue - investedAmount
    console.log(profitLoss);

    return (
        <div className='flex justify-between items-center mt-6 mb-7'>
            <div>
                <p className='text-xs font-semibold text-text-muted mb-3'>TOTAL PORTFOLIO VALUE</p>
                <h2 className='text-3xl text-text-white font-bold mb-1.5'>${investedAmount}</h2>
                <p className='text-xs text-positive font-semibold'>${profitLoss}</p>
            </div>
            <button className='text-black bg-accent rounded-lg w-[150px] h-[40px]'>+ Add Asset</button>
        </div>
    )
}