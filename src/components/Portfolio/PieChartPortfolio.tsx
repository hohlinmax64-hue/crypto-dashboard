import {Cell, Pie, PieChart, Tooltip} from "recharts";
import {useContext, useMemo} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";
import CustomTooltip from "../LineCahrts/CustomTooltip.tsx";

export default function PieChartPortfolio() {
    const context = useContext(ContextBoughtAsset);

    if(!context){
        throw new Error('No context');
    }

    const { boughtAssetContext } = context;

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
            return {name, totalPrice}
        })
        return total;
    }, [boughtAssetContext])

    const arr = getGroupedAssets;
    const COLORS = ["#0088FE", "#00C49F","#FFBB28", "#FF8042", "#F44236"]

    return (
        <>
            <PieChart width={200} height={200}>
                <Pie data={arr.slice(0, 5)} dataKey="totalPrice">
                    {arr?.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]}/>
                    ))}
                </Pie>
                <Tooltip content={CustomTooltip}/>
            </PieChart>
        </>
    )
}