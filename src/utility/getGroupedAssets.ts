import type {BouthCoinData} from "../types/BouthCoinData.ts";
import type {GroupedAsset} from "../types/GroupedAsset.ts";

export function getGroupedAssets(listAssets: BouthCoinData[]): GroupedAsset[] {
    if(!listAssets) {
        throw new Error('2 BoughtAssets is not defined');
    }

    const getId = listAssets?.map((currentValue) => ({
        id: currentValue.id,
        amount: currentValue.amount,
        totalSum: currentValue.price,
    }));

    const idCoins = [...new Set(getId.map((currentValue) => currentValue.id))]
    const grouped = idCoins.map((coinId) => {
        const filteredId = getId.filter((coin) => coin.id === coinId);
        return filteredId;
    });
    const total = grouped.map((grouped) => {
        const id = grouped[0].id;
        const amount = grouped.reduce((a, b) => a + Number(b.amount), 0);
        const totalSum = grouped.reduce((a, b) => a + Number(b.totalSum), 0);

        return {id, amount, totalSum}
    })
    return total;
}

