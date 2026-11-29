import {
    CartesianGrid,
    Line,
    LineChart,
    XAxis,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import CustomTooltip from "../LineCahrts/CustomTooltip.tsx";
import type {BouthCoinData} from "../../types/BouthCoinData.ts";

interface LinePortfolioProps {
    dataPortfolio: BouthCoinData[]
}

export default function LinePortfolio({dataPortfolio}: LinePortfolioProps) {


    return (
        <>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dataPortfolio}>
                    <CartesianGrid
                        horizontal={true}
                        vertical={false}
                        stroke='var(--color-border)'
                        strokeDasharray="0"/>

                    <XAxis
                        stroke='var(--color-border)'
                        dataKey='data'
                        tickFormatter={(tickItem) => new Date(tickItem).toLocaleDateString()}
                    />

                    <Tooltip content={CustomTooltip}/>

                    <Line
                        type="linear"
                        dataKey='price'
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </>
    )
}