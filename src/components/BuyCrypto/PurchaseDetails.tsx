import {Card} from "antd";
import {type ChangeEvent, useContext, useState} from "react";
import {ChoisContext, ContextBoughtAsset} from "../../utility/Context.ts";
import type {BouthCoinData} from "../../types/BouthCoinData.ts";

export default function PurchaseDetails() {
    const [inputAmountSum, setInputAmountSum] = useState('');

    const contextBoughtAsset = useContext(ContextBoughtAsset);
    const contextChoisCoin = useContext(ChoisContext);

    if(!contextChoisCoin){
        throw new Error('PurchaseDetails must be used within the context')
    }
    const { cryptoChois } = contextChoisCoin

    if(contextBoughtAsset === null) {
        throw new Error('PurchaseDetails must be used within the context')
    }

    const {setBoughtAssetContext} = contextBoughtAsset

    function handleInputAmountSum(e: ChangeEvent<HTMLInputElement>) {
        setInputAmountSum(e.target.value);
    }

    function sumReceiveCryptoAmount() {
        const regex = /^[0-9]+(\.[0-9]+)?$/;

        // 1. Проверяем формат введённой суммы
        if (!regex.test(inputAmountSum)) {
            return null;
        }

        // 2. Проверяем, выбрана ли монета
        if (cryptoChois === undefined) {
            return null;
        }

        // 3. Преобразуем строку в число
        const num = Number(inputAmountSum);

        // 4. Проверяем корректность и положительность суммы
        if (!Number.isFinite(num) || num <= 0) {
            return null;
        }

        // 5. Проверяем цену монеты
        if (!Number.isFinite(cryptoChois.current_price) ||
            cryptoChois.current_price <= 0) {
            return null;
        }

        // 6. Рассчитываем количество приобретаемой криптовалюты
        const result = num / cryptoChois.current_price;

        if (!Number.isFinite(result) || result <= 0) {
            return null;
        }

        return result;
    }

    const resultBrouthCryptoAmount = sumReceiveCryptoAmount();

    function handleSBuyAsset() {
        if (cryptoChois === null) {
            return
        }
        const amount= sumReceiveCryptoAmount();

        if (amount === null) {
            return;
        }
        const bouthCryptoAmount: BouthCoinData = {
            id: cryptoChois?.id,
            name: cryptoChois?.name,
            img: cryptoChois?.image,
            symbol: cryptoChois?.symbol,
            price: inputAmountSum,
            current_price: cryptoChois?.current_price,
            type: 'Purchase',
            amount: Number(resultBrouthCryptoAmount),
            data: new Date().toLocaleDateString("ru-RU"),
            status: 'Completed',
        };
        setBoughtAssetContext(prev => [...prev, bouthCryptoAmount])
    }


    return (
        <Card styles={{
            header: {
                borderBottom: 'none',
            },
        }}
        style={{
            width: 600,
            backgroundColor: 'var( --color-surface)',
            border: '2px solid var( --color-border )',
            borderBottom: 'none',
        }}
        >
            <h2 className='text-xl font-semibold text-text-white pb-3'>Purchase Details</h2>
            <div className="flex justify-between items-center mb-6">
                {cryptoChois &&
                    <div className="flex items-center gap-2 ">
                        <img src={cryptoChois?.image} alt={cryptoChois?.name} className="w-[40px] h-[40px] object-contain" />
                        <div className="w-[300px] flex flex-col">
                            <p className='text-text-white text-lg font-semibold mr-1'>{cryptoChois?.name}</p>
                            <p className='text-text-muted text-lg'>({cryptoChois?.symbol.toUpperCase()})</p>
                        </div>
                    </div>
                }
                <div className="flex flex-col items-end">
                    <p className='text-text-muted text-sm'>Current price</p>
                    {cryptoChois &&
                        <p className='text-xl font-semibold text-text-white'>
                                ${cryptoChois?.current_price.toLocaleString('en', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            })}
                        </p>}
                </div>
            </div>
            <div className="flex flex-col mb-5 ">
                <p className='text-text-muted text-sm font-semibold'>Amount</p>
                <div>
                    <input
                        value={inputAmountSum}
                        onChange={handleInputAmountSum}
                        placeholder='price'
                        className='w-full border rounded-lg border-text-muted outline-none text-text-white text-lg p-2'/>
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center mb-4">
                    <p className='text-text-muted text-sm'>
                        You will receive
                    </p>
                    <div className='text-text-white text-lg'>
                        <span>
                            {cryptoChois &&
                                <span className='flex items-center gap-1'>
                                    {resultBrouthCryptoAmount}
                                <img src={cryptoChois?.image} alt={cryptoChois?.name} className="w-[40px] h-[40px] object-contain"/>
                            </span>}
                        </span>
                    </div>
                </div>
                <div className="flex justify-between items-center mb-4">
                    <p className='text-text-muted text-sm'>Network free</p>
                    <p className='text-text-white text-lg'>0.00$</p>
                </div>
                <div className="w-full h-[1px] bg-border mb-3" />
                <div className="flex justify-between items-center mb-5">
                    <h3 className='text-xl text-text-white'>Total</h3>
                    <h3 className='text-xl text-text-white'>{
                        inputAmountSum.replace(/[^\p{L}\p{N}\s]/gu, "")
                    }$</h3>
                </div>
                <button className='w-full bg-accent p-3 rounded-md text-lg font-bold'
                        onClick={handleSBuyAsset}
                        disabled={inputAmountSum === ''}
                >
                    Buy {cryptoChois?.symbol.toUpperCase()}
                </button>
            </div>
        </Card>
    )
}