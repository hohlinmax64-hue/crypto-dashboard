import {useContext} from "react";
import {ContextFavoriteAsset} from "../../utility/Context.ts";
import type {CryptoData} from "../../types/CryptoData.ts";
import { Table } from 'antd';
import type { TableProps } from 'antd';
import LineTrends from "../LineCahrts/LineTrends.tsx";


export function FavoriteAssets() {
    const context = useContext(ContextFavoriteAsset)

    if (!context) {
        throw new Error('No favorite assets found.')
    }

    const {setFavoriteAssets, favoriteAssets} = context
    const favoritesArray: CryptoData[] = Array.from(favoriteAssets);
    console.log('Favorite assets array: ', favoritesArray);

    function handleRemoveFavoriteAssets(coin: CryptoData) {
        setFavoriteAssets((prev) => {
            const updatedFavorites = new Set(prev);
            updatedFavorites.delete(coin);
            return updatedFavorites;
        })
    }

    const columns: TableProps['columns'] = [
        {
            title: 'ASSET',
            dataIndex: 'name',
            key: 'name',
            render: (_, value) =>
                <div className='flex items-center gap-2.5'>
                    <img className='w-7.5 h-7.5' src={value.image} alt={value.name} />
                    <div>
                        <p className='font-semibold text-xs'>{value.name}</p>
                        <p className='text-xs uppercase'>{value.symbol}</p>
                    </div>
                </div>
            },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (_, value) =>
                <p>${value.current_price === undefined || null ? 'Not info' : value.current_price.toLocaleString('en')}</p>
        },
        {
            title: '24H CHANGE',
            dataIndex: 'price_change_percentage_24h',
            key: 'price_change_percentage_24h',
            render: (_, value) =>
                <p
                    style={{color: value.price_change_percentage_24h === undefined || null
                            ? 'var(--color-text-muted)'
                            : value.price_change_percentage_24h >= 0
                                ? 'var(--color-positive)'
                                : 'var(--color-negative)'
                    }}
                >{value.price_change_percentage_24h === undefined || value.price_change_percentage_24h === null
                    ? 'Not Info'
                    : `${value.price_change_percentage_24h.toFixed(2)}%`
                }</p>
        },
        {
            title: '7D TREND',
            key: 'action',
            render: (_, item) => (
                <div className='w-full h-[50px]'>
                    <LineTrends data={item.sparkline_in_7d}/>
                </div>
            ),
        },
        {
            title: 'ACTION',
            key: 'remove',
            render: (record) => (
                <div>
                    <button onClick={() => handleRemoveFavoriteAssets(record)}>Remove</button>
                </div>
            ),
        },
    ];

    return (
        <div className='bg-surface border-border rounded-lg p-4'>
            <Table
                rowKey="id"
                className='crypto-table table-favorites'
                columns={columns}
                dataSource={favoritesArray}
                pagination={{
                    total: favoritesArray.length,
                    defaultCurrent: 1,
                    defaultPageSize: 6,
                    showSizeChanger: false,
                }}
            />
        </div>
    )
}