import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import ProductList from './Pages/ProductList.jsx';
import ProductForm from './Pages/ProductForm.jsx';
import StorageForm from './Pages/StorageForm.jsx';
import SupplierForm from './Pages/SupplierForm.jsx';
import Report from './Pages/Report.jsx';
import EditProductForm from './Pages/EditProductForm.jsx';
import AdminUsers from './Pages/AdminUsers.jsx';
import './styles/styles.css';


function App() {

    const setToken = (token) => {
        console.log("Token set:", token);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/products" element={<ProductList />} />
                <Route path="/" element={<Login setToken={setToken} />} />
                <Route path="/register" element={<Register />} />
                <Route path="/add-product" element={<ProductForm />} />
                <Route path="/add-storage" element={<StorageForm />} />
                <Route path="/add-supplier" element={<SupplierForm />} />
                <Route path="/report" element={<Report />} />
                <Route path="/edit-product/:id" element={<EditProductForm />} />
                <Route path="/admin-users" element={<AdminUsers />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;