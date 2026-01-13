import {Route,createBrowserRouter,createRoutesFromElements,RouterProvider} from 'react-router-dom'
import React from 'react';
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import ProductPage from './pages/ProductPage';
import EditProductPage from './pages/EditProductPage';
import CreateProductPage from './pages/CreateProductPage';
import StagesComplionDataTablePage from './pages/StagesComplionDataTablePage';
import DefectReportPage from './pages/DefectReportPage';
import SparePage from './pages/SparePage';
import StockSSReportPage from './pages/StockSSReportPage';
import StockSBReportPage from './pages/StockSBReportPage';
import QueryFormPage from './pages/QueryFormPage';
import CheckingStageSummaryFilter from './components/CheckingStageSummaryFilter';
import ReworkPage from './pages/ReworkPage';
import UrgentOrderPage from './pages/UrgentOrderPage';

const router=createBrowserRouter(
  createRoutesFromElements(
  <Route path='/' element={<MainLayout/>}>
    <Route index element={<HomePage/>}/>
    <Route path='/Stages' element={<StagesComplionDataTablePage/>}/>
    <Route path='/Product' element={<ProductPage/>}/>
    <Route path='/edit/:id' element={<EditProductPage/>}/>
    <Route path='/create' element={<CreateProductPage/>}/>
    <Route path='/Defect' element={<DefectReportPage/>}/>
    <Route path='/Spare' element={<SparePage/>}/>
    <Route path='/StockSS' element={<StockSSReportPage/>}/>
    <Route path='/StockSB' element={<StockSBReportPage/>}/>
    <Route path='/Query' element={<QueryFormPage/>}/>
    <Route path='/Checking' element={<CheckingStageSummaryFilter />}/>
    <Route path='/Rework' element={<ReworkPage />}/>
    <Route path='/UrgentOrder' element={<UrgentOrderPage />}/>
  </Route>
)
);

const App=()=> {
  return <RouterProvider router={router}/>;
};

export default App;

