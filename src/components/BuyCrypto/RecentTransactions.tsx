import {Space, Table, type TableProps} from 'antd';
import {useContext} from "react";
import {ContextBoughtAsset} from "../../utility/Context.ts";

const columns: TableProps['columns'] = [
    {
        key: '1',
        title: 'Asset',
        dataIndex: 'name',
        render: (_, value) =>
            <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                        <img src={value.asset.img} alt={value.asset.name} className="w-[40px] h-[40px] object-contain"/>
                        <div>
                            <p className="font-semibold text-sm text-text-white">
                                {value.asset.name}
                            </p>
                            <p className="text-sm uppercase text-gray-400">
                                {value.asset.symbol}
                            </p>
                        </div>
                    </div>
            </div>
    },
    {
        key: '2',
        title: 'Type',
        dataIndex: 'type',
        render: (_, value) =>
            <p className='text-accent font-semibold'>
                {value.asset.type}
            </p>,
    },
    {
        key: '3',
        title: 'Data',
        dataIndex: 'data',
        render: (_, value) => <p className='text-text-muted font-semibold'>{value.asset.data}</p>,
    },
    {
        key: '4',
        title: 'Amount',
        dataIndex: 'amount',
        render: (_, value) => (
            <div className='flex gap-2' >
                <p>{value.asset.amount}</p>
                <p className='text-text-muted'>${value.asset.price}</p>
            </div>
        ),
    },
    {
        key: '5',
        title: 'Status',
        dataIndex: 'status',
        render: (_, value) => (
            <Space size="medium">
                <span className="inline-flex items-center gap-2 w-fit px-2 py-1 rounded-sm text-xs text-slate-200 bg-emerald-900">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {value.asset.status}
                    </span>
            </Space>
        ),
    },
];


export default function RecentTransactions() {

    const contextBoughtAsset = useContext(ContextBoughtAsset);

    if(!contextBoughtAsset) {
        throw new Error('list in null')
    }
    const { boughtAssetContext } = contextBoughtAsset

    const transactions = boughtAssetContext?.map((item) => ({
        id: crypto.randomUUID(),
        asset: item
    }));

    return (
        <div className="bg-surface p-4 border border-border rounded-xl">
            <div className='flex justify-between items-center'>
                <h2 className='text-text-white text-xl font-semibold'>Reacent Transactions</h2>
                <button className='text-accent'>View All</button>
            </div>
            <Table
                className='crypto-table table-ReacentTransactions'
                columns={columns}
                rowKey="id"
                dataSource={transactions}
                pagination={{
                    total: transactions?.length,
                    defaultCurrent: 1,
                    defaultPageSize: 3,
                    showSizeChanger: false,
                }}
            />
        </div>
    )
}