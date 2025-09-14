import axios from 'axios';

const API_URL = "http://localhost:5244/api";

export const getProducts = async () => {
    const { data } = await axios.get(
        `${API_URL}/products/get-products`
    );
    return {
        products: data.products,
        totalCount: data.totalCount
    };
}

export const editProduct = async (productInfo) => {
    const { data } = await axios.post(
        `${API_URL}/products/edit-product`,
        productInfo
    );
    return data;
}


export const deleteProduct = async (id) => {
    const { data } = await axios.post(
        `${API_URL}/products/delete-product/${id}`
    );
    return data;
}

export const applyFilters = async (filters) => {
    const { data } = await axios.post(
        `${API_URL}/filter/get-products-by-filter`,
        filters
    );
    return data;
}

export const addProduct = async (productInfo) => {
    const { data } = await axios.post(
        `${API_URL}/products/add-product`,
        productInfo
    );
    return data;
}

export const addStorage = async (storageInfo) => {
    const { data } = await axios.post(
        `${API_URL}/data/add-storage`,
        storageInfo
    );
    return data;
}

export const addSupplier = async (supplierInfo) => {
    const { data } = await axios.post(
        `${API_URL}/data/add-supplier`,
        supplierInfo
    );
    return data;
}

export const getSuppliers = async () => {
    const { data } = await axios.get(
        `${API_URL}/data/get-suppliers`
    );
    return data.suppliers;
}

export const getStorages = async () => {
    const { data } = await axios.get(
        `${API_URL}/data/get-storages`
    );
    return data.storages;
}


