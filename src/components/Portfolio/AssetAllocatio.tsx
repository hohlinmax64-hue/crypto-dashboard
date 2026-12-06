import PieChartPortfolio from "./PieChartPortfolio.tsx";
import {useContext, useMemo} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";

export default function AssetAllocation() {
    const contextBouthAssets = useContext(ContextBoughtAsset);

    if(!contextBouthAssets) {
        throw new Error('BouthAssets is not defined');
    }
    const {boughtAssetContext} = contextBouthAssets;

    // function getInvestedAmount() {
    //     if(!boughtAssetContext) {
    //         throw new Error('2 BoughtAssets is not defined');
    //     }
    //     const value = boughtAssetContext.reduce((acc, currentValue) => acc + Number(currentValue.price), 0);
    //     return value
    // }
    //
    const getInvestedAmount = useMemo(() => {
        if(!boughtAssetContext) {
            throw new Error('2 BoughtAssets is not defined');
        }
        const value = boughtAssetContext.reduce((acc, currentValue) => acc + Number(currentValue.price), 0);
        return value
    }, [boughtAssetContext])

    const investedAmount = getInvestedAmount;

    const getGroupedAssets = useMemo(() => {
        if(!boughtAssetContext) {
            throw new Error('2 BoughtAssets is not defined');
        }

        const getId = boughtAssetContext.map((currentValue) => ({
            name: currentValue.name,
            totalSum: currentValue.price,
        }));

        const idCoins = [...new Set(getId.map((currentValue) => currentValue.name))]
        const grouped = idCoins.map((coinId) => {
            const filteredId = getId.filter((coin) => coin.name === coinId);
            return filteredId;
        });
        const total = grouped.map((grouped) => {
            const name = grouped.find((currentValue) => currentValue.name)?.name;
            const totalPrice = grouped.reduce((a, b) => a + Number(b.totalSum), 0);
            const percentage = (totalPrice / investedAmount) * 100;
            return {name, percentage}
        })

        return total;
    }, [boughtAssetContext, investedAmount]);

    const coin = getGroupedAssets;
    const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#F44236"];
    return (
        <div className='w-106.25 h-82.5 text-text-muted bg-surface border border-border rounded-xl p-5'>
            <div className='mb-6'>
                <h3 className='text-text-white text-sm font-semibold mb-1.5'>Asset Allocation</h3>
                <p className='text-xs'>By current market value</p>
            </div>
            <div>
                <div className="flex items-center gap-6">
                    <PieChartPortfolio/>
                    <div className="w-35 flex flex-col gap-7">
                        {coin.slice(0, 4).map((currentCoin, index) => (
                            <div key={currentCoin.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <span
                                        className="w-3 h-3 rounded-md"
                                        style={{ backgroundColor: colors[index % colors.length] }}
                                    />
                                    <p className="text-slate-400">
                                        {currentCoin.name}
                                    </p>
                                </div>
                                <span className="font-semibold text-slate-100">
                                    {currentCoin.percentage.toFixed(0)}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}