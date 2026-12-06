import {Table, type TableProps} from 'antd';
import {useContext, useMemo} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";

const columns: TableProps['columns'] = [
    {
        key: '1',
        title: 'Asset',
        dataIndex: 'name',
        render: (_, value) =>
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                    <img src={value.img} alt={value.name} className="w-10 h-10 object-contain"/>
                    <div>
                        <p className="font-semibold text-sm text-text-white">
                            {value.name}
                        </p>
                        <p className="text-sm uppercase text-gray-400">
                            {value.symbol}
                        </p>
                    </div>
                </div>
            </div>
    },
    {
        key: '2',
        title: 'QUANTITY',
        dataIndex: 'amount',
        render: (_, value) =>
                <p>{value.amount}</p>
    },
    {
        key: '3',
        title: 'VALUE',
        dataIndex: 'currentValue',
        render: (_, value) => <p className='text-text-white font-semibold'>${value.currentValue.toLocaleString('en-US')}</p>,
    },
    {
        key: '4',
        title: 'Price',
        dataIndex: 'currentPrice',
        render: (_, value) => (
            <div className='flex gap-2' >
                <p className='text-text-white'>${value.currentPrice.toLocaleString('en-Us')}</p>
            </div>
        ),
    },
];

export default function TablePortfolioAssets() {
    const context = useContext(ContextBoughtAsset);

    if(!context){
        throw new Error('list is null')
    }
    const { boughtAssetContext } = context

    // function getGroupedAssets() {
    //     const getId = boughtAssetContext?.map((currentValue) => ({
    //         id: currentValue.id,
    //         name: currentValue.name,
    //         symbol: currentValue.symbol,
    //         img: currentValue.img,
    //         buyPrice: Number(currentValue.price),
    //         currentPrice: Number(currentValue.current_price),
    //         amount: Number(currentValue.amount),
    //         totalInvested:
    //             Number(currentValue.price) * Number(currentValue.amount),
    //     }));
    //
    //     const idCoins = [...new Set(getId?.map((currentValue) => currentValue.id))]
    //
    //     const grouped = idCoins.map((coinId) => {
    //         const filteredId = getId?.filter((coin) => coin.id === coinId);
    //         return filteredId;
    //     });
    //     const total = grouped.map((grouped) => {
    //         if(!grouped) {
    //             throw new Error('Grupped grouped asset not found.');
    //         }
    //
    //         const id = grouped[0].id
    //         const name = grouped[0].name
    //         const symbol = grouped[0].symbol
    //         const img = grouped[0].img
    //
    //         const averageBuyPrice = grouped.reduce((a, b) => a + Number(b.amount) * Number(b.currentPrice), 0);
    //         const amount = grouped?.reduce((a, b) => a + Number(b.amount), 0);
    //         const totalSum = grouped?.reduce((a, b) => a + Number(b.totalInvested), 0);
    //
    //         const price = averageBuyPrice / amount;
    //         const currentPrice = grouped[0]?.currentPrice;
    //         const currentValue = amount * currentPrice;
    //
    //         return {
    //             id,
    //             name,
    //             symbol,
    //             price,
    //             img,
    //             amount,
    //             totalSum,
    //             currentPrice,
    //             currentValue
    //         }
    //     })
    //     return total;
    // }

    const getGroupedAssets = useMemo(() => {
        const getId = boughtAssetContext?.map((currentValue) => ({
            id: currentValue.id,
            name: currentValue.name,
            symbol: currentValue.symbol,
            img: currentValue.img,
            buyPrice: Number(currentValue.price),
            currentPrice: Number(currentValue.current_price),
            amount: Number(currentValue.amount),
            totalInvested:
                Number(currentValue.price) * Number(currentValue.amount),
        }));

        const idCoins = [...new Set(getId?.map((currentValue) => currentValue.id))]

        const grouped = idCoins.map((coinId) => {
            const filteredId = getId?.filter((coin) => coin.id === coinId);
            return filteredId;
        });
        const total = grouped.map((grouped) => {
            if(!grouped) {
                throw new Error('Grupped grouped asset not found.');
            }

            const id = grouped[0].id
            const name = grouped[0].name
            const symbol = grouped[0].symbol
            const img = grouped[0].img

            const averageBuyPrice = grouped.reduce((a, b) => a + Number(b.amount) * Number(b.currentPrice), 0);
            const amount = grouped?.reduce((a, b) => a + Number(b.amount), 0);
            const totalSum = grouped?.reduce((a, b) => a + Number(b.totalInvested), 0);

            const price = averageBuyPrice / amount;
            const currentPrice = grouped[0]?.currentPrice;
            const currentValue = amount * currentPrice;

            return {
                id,
                name,
                symbol,
                price,
                img,
                amount,
                totalSum,
                currentPrice,
                currentValue
            }
        })
        return total;
    }, [boughtAssetContext])

    return (
        <div className='bg-surface border-border rounded-lg'>
            <div className='flex items-center gap-7 p-4'>
                <h2 className='text-xl text-text-white font-semibold'> Your assets</h2>
                <p className='text-text-muted text-xs'>Simulated holdings</p>
            </div>
            <Table
                className='crypto-table table-transactions'
                columns={columns}
                rowKey='id'
                dataSource={getGroupedAssets}
                pagination={{
                    total: getGroupedAssets?.length,
                    defaultCurrent: 1,
                    defaultPageSize: 3,
                    showSizeChanger: false,
                }}
            />

        </div>
    )
}