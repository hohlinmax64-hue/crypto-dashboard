import { Table } from 'antd';
import {useCrypto} from "../../hooks/useCrypto.ts";
import type {CryptoData} from "../../types/CryptoData.ts";
import {useCallback, useContext, useMemo, useState} from "react";
import {FilterCoinsGainers, FilterCoinsLosers} from "../../utility/FilterTableCoinsDetails.ts";
import type {GlobalMarketData} from "../../types/GlobalMarketData.ts";
import {ContextFavoriteAsset} from "../../utility/Context.ts";

const { Column } = Table;
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;
export default function TableCoinsDetails() {
    const [activeTab, setActiveTab] = useState('All');

    const { data: coinsData } = useCrypto<CryptoData[]>(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&x_cg_demo_api_key=${API_KEY}`    )

    const { data: globalData } = useCrypto<GlobalMarketData>(
        `https://api.coingecko.com/api/v3/global?x_cg_demo_api_key=${API_KEY}`
    )

    const context = useContext(ContextFavoriteAsset)

    if(!context) {
        throw new Error('Could not find a market data');
    }

    const {setFavoriteAssets} = context

    const filteredData = useMemo(() => {
        const filterData = coinsData ?? []
        if(activeTab === 'All') {
            return filterData
        }
        if(activeTab === 'Gainers') {
            return FilterCoinsGainers(filterData)
        }
        if(activeTab === 'Losers') {
            return FilterCoinsLosers(filterData)
        }
        return filterData
    }, [coinsData, activeTab])

    // function handleFavoriteAssets(coin: CryptoData) {
    //     setFavoriteAssets((prev) => {
    //         const value = new Set(prev)
    //         if(value.has(coin)){
    //             value.delete(coin)
    //         }
    //         else {
    //             value.add(coin)
    //         }
    //         return value
    //     })
    // }

    const handleFavoriteAssets = useCallback((coin: CryptoData) => {
        setFavoriteAssets((prev) => {
            const value = new Set(prev)
            if(value.has(coin)){
                value.delete(coin)
            }
            else {
                value.add(coin)
            }
            return value
        })
    }, [])

    return (
        <div>
            <div className="p-4.5">
                <div className='flex items-center gap-12 mb-3'>
                    <div>
                        <h2 className='text-2xl font-bold text-text-white'>
                            ${globalData?.data.total_market_cap.usd.toLocaleString('en') === undefined
                            ? 'Not info'
                            : globalData?.data.total_market_cap.usd.toLocaleString('en').length >= 13
                                ?`${globalData?.data.total_market_cap.usd.toLocaleString('en').slice(0, 4)}T`
                                :`${globalData?.data.total_market_cap.usd.toLocaleString('en').slice(0, 4)}B`
                        }
                        </h2>
                        <p className="text-sm text-text-muted">Total market cap</p>
                    </div>
                    <p className='text-xs text-positive'
                       style={{color: globalData?.data.market_cap_change_percentage_24h_usd === undefined
                               ? 'var(--color-text-muted)'
                               : globalData?.data.market_cap_change_percentage_24h_usd >= 0
                                   ? 'var(--color-positive)'
                                   : 'var(--color-negative)',
                       }}
                    >
                        {globalData?.data.market_cap_change_percentage_24h_usd !== undefined
                            ? globalData?.data.market_cap_change_percentage_24h_usd.toFixed(2)
                            : 'Not Info'
                        }% Today
                    </p>
                </div>
                <div className='bg-surface px-4 py-3.5 border border-border rounded-xs'>
                <div className='flex items-center mb-5'>
                    <h2 className='font-semibold text-sm text-text-white mr-3.5'>All assets</h2>
                    <p className='text-text-muted text-xs'>Top {coinsData?.length} by market cap</p>
                </div>
                <div className='text-text-muted text-xs flex items-center gap-10'>
                    <div className="text-text-muted text-xs flex items-center gap-3 mb-6 mt-6">
                        {['All', 'Gainers', 'Losers'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-5 py-2.5 rounded-md border transition duration-300
                                ${activeTab === tab
                                    ? 'bg-hover border-accent text-white'
                                    : 'border-transparent hover:bg-hover hover:border-accent'
                                }
                               `}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            <Table
                className="crypto-table"
                dataSource={filteredData}
                rowKey="id"
                pagination={{
                    total: filteredData.length,
                    defaultCurrent: 1,
                    defaultPageSize: 6,
                    showSizeChanger: false,
                }}
            >
                <Column title="#"
                        key="market_cap_rank"
                        dataIndex="market_cap_rank"
                        render={(value) =>
                        <p className='text-text-muted'>{value.market_cap_rank}</p>
                }
                />
                <Column title="ASSET"
                        dataIndex="name"
                        key="name"
                        render={(_,value) =>
                            <div className='flex items-center gap-2.5'>
                                <img className='w-7.5 h-7.5' src={value.image} alt={value.name} />
                                <div>
                                    <p className='font-semibold text-xs'>{value.name}</p>
                                    <p className='text-xs uppercase'>{value.symbol}</p>
                                </div>
                            </div>
                }
                />
                <Column
                    title="PRICE"
                    dataIndex="current_price"
                    key="current_price"
                    render={(_, value) =>
                        <p>${value.current_price === undefined || null ? 'Not info' : value.current_price.toLocaleString('en')}</p>
                }
                />
                <Column
                    title="24H"
                    dataIndex="price_change_percentage_24h"
                    key="price_change_percentage_24h"
                    render={(_, value) =>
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
                    }
                />
                <Column
                    title="MARKET CAP"
                    dataIndex="market_cap"
                    key="market_cap"
                    render={(_, value) =>
                    <p>{value.market_cap === undefined || null
                        ? 'Not info'
                        : value.market_cap >= 1000000000000
                            ? `${value.market_cap.toLocaleString('en').slice(0, 4)}T`
                            : `${value.market_cap.toLocaleString('en').slice(0, 4)}B`

                    }</p>
                }
                />
                <Column
                    title="VOLUME"
                    dataIndex="total_volume"
                    key="total_volume"
                    render={(_, value) =>
                        <p>
                            {value.total_volume === undefined || null
                                ? 'Not info'
                                : value.total_volume >= 1000000000000
                                    ? `${value.total_volume.toLocaleString('en').slice(0, 4)}T`
                                    : value.total_volume >= 1000000000
                                        ? `${value.total_volume.toLocaleString('en').slice(0, 4)}B`
                                        : `${value.total_volume.toLocaleString('en').slice(0, 5)}M`

                            }
                        </p>
                }
                />
                <Column
                    title=""
                    key='market_cap_rank'
                    dataIndex="market_cap_rank"
                    render={(_, value: CryptoData) =>
                        <button onClick={() => handleFavoriteAssets(value)}>☆</button>
                }
                />
            </Table>
            </div>
            </div>
        </div>
    )
}