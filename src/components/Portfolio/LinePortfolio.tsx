import {
    CartesianGrid,
    Line,
    LineChart,
    XAxis,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import CustomTooltip from "../LineCahrts/CustomTooltip.tsx";
import type {PortfolioHistory} from "../../types/PortfolioHistory.ts";

interface LinePortfolioProps {
    dataPortfolio: PortfolioHistory[];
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
                        dataKey='timestamp'
                        tickFormatter={(tickItem) => new Date(tickItem).toLocaleDateString()}
                    />

                    <Tooltip content={CustomTooltip}/>

                    <Line
                        type="linear"
                        dataKey='totalValue'
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </>
    )
}