import {Card} from "antd";
import LinePortfolio from "./LinePortfolio.tsx";
import {useContext, useState} from "react";
import {ContextBoughtAsset, ContextHistoryBoughtAsset} from "../../utility/Context.ts";
import {usePortfolioHistory} from "../../hooks/usePortfolioHistory.ts";
import {getGroupedAssets} from "../../utility/getGroupedAssets.ts";

export default function PortfolioPerformance() {
    // контекст
    const context = useContext(ContextBoughtAsset);
    const contextHistoryAssets = useContext(ContextHistoryBoughtAsset);

    const [day, setDay] = useState(1);
    const periods = [
        { label: '1D', value: 1 },
        { label: '7D', value: 7 },
        { label: '14D', value: 14 },
        { label: '1M', value: 30 },
        { label: '3M', value: 90 },
        { label: '1Y', value: 365 },
    ];
    
    if(!context) {
        throw new Error('context is nill');
    }
    
    const { boughtAssetContext } = context;

    if (!boughtAssetContext) {
        throw new Error('boughtAssetContext is nill');
    }

    const groupedAssets = getGroupedAssets(boughtAssetContext);

    const {portfolioHistory} = usePortfolioHistory(groupedAssets, day);

    if(!contextHistoryAssets) {
        throw new Error('contextHistoryAssets is nill');
    }

    return (
        <>
            <Card style={{
                width:'850px',
                height: '330px',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)'
            }}>
                <div className='flex justify-between items-center mb-10'>
                    <div>
                        <h2 className='text-text-white text-sm font-semibold mb-2'>Portfolio performance</h2>
                        <p className='text-text-muted text-xs'>Value over time</p>
                    </div>
                    <div className='flex gap-1'>
                        <div className="flex gap-1">
                            {periods.map((period) => (
                                <button
                                    key={period.value}
                                    onClick={() => setDay(period.value)}
                                    className={`border rounded-md p-2 transition-colors duration-200 ${
                                        day === period.value
                                            ?  'border-accent text-accent'
                                            : 'border-border text-text-muted hover:bg-hover'
                                    }`}
                                >
                                    {period.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div style={{ width: '100%', height: '220px' }}>
                    <LinePortfolio dataPortfolio={portfolioHistory} />
                </div>
            </Card>
        </>
    )
}