import {Card} from "antd";
import LinePortfolio from "./LinePortfolio.tsx";
import {useContext} from "react";
import {ContextBoughtAsset, ContextHistoryBoughtAsset} from "../../utility/Context.ts";
import {usePortfolioHistory} from "../../hooks/usePortfolioHistory.ts";
import {getGroupedAssets} from "../../utility/getGroupedAssets.ts";

export default function PortfolioPerformance() {
    // контекст
    const context = useContext(ContextBoughtAsset);
    const contextHistoryAssets = useContext(ContextHistoryBoughtAsset);
    
    if(!context) {
        throw new Error('context is nill');
    }
    
    const { boughtAssetContext } = context;

    if (!boughtAssetContext) {
        throw new Error('boughtAssetContext is nill');
    }

    const groupedAssets = getGroupedAssets(boughtAssetContext);

    const {portfolioHistory} = usePortfolioHistory(groupedAssets, 7);

    if(!contextHistoryAssets) {
        throw new Error('contextHistoryAssets is nill');
    }

    console.log('portfolioHistory:', portfolioHistory);
    console.log('Array?', Array.isArray(portfolioHistory));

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
                </div>
                <div style={{ width: '100%', height: '220px' }}>
                    <LinePortfolio dataPortfolio={portfolioHistory} />
                </div>
            </Card>
        </>
    )
}