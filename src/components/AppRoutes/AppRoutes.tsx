import { lazy, Suspense } from 'react';
import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from 'antd';

import {Routes, Route} from "react-router-dom";
const Dashboard = lazy(() => import("../../pages/Dashboard.tsx"))
const Markets = lazy(() => import( "../../pages/Markets.tsx"))
const Portfolio = lazy(() => import("../../pages/Portfolio.tsx"))
const Watchlist = lazy(() => import("../../pages/Watchlist.tsx"))
const MainLayout = lazy(() => import("../../layouts/MainLayout.tsx"))
const BuyCrypto = lazy(() => import("../../pages/BuyCrypto.tsx"))

export default function AppRoutes(){

    return (
        <Suspense fallback={
            <div className='bg-surface flex h-screen items-center justify-center'>
                <Spin indicator={
                    <LoadingOutlined style={{ fontSize: 48 }} spin />
                }/>
            </div>
        }>
            <Routes>
                <Route path='/' element={ <MainLayout />} >
                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="markets" element={<Markets />} />
                    <Route path="portfolio" element={<Portfolio />} />
                    <Route path="watchlist" element={<Watchlist />} />
                    <Route path="buycrypto" element={<BuyCrypto />} />
                </Route>
            </Routes>
        </Suspense>
    )
};