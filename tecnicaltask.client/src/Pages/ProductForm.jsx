import { useQuery, useMutation } from '@tanstack/react-query';
import { useState } from "react";
import { addProduct } from '../productsApi';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSuppliers, getStorages } from '../productsApi';
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';



function ProductForm() {
    const initialProductInfo = {
        name: '',
        supplierId: null,
        dateMade: '',
        expiresAt: '',
        storageId: null,
        quantity: null
    };

    const [message, setMessage] = useState("");
    const [productInfo, setProductInfo] = useState(initialProductInfo);
    const [errorMessage, setErrorMessage] = useState("");

    const { mutate, isPending } = useMutation({
        mutationFn: addProduct,
        onSuccess: (data) => {
            setMessage(data.message);
            setProductInfo(initialProductInfo);
        },
        onError: (error) => {
            const msg = error?.response?.data?.message || "Не вдалося додати товар";
            setErrorMessage(msg);
            setMessage(""); 
        }
    });

    const { data: suppliers } = useQuery({
        queryKey: ['suppliers'],
        queryFn: getSuppliers
    });

    const { data: storages } = useQuery({
        queryKey: ['storages'],
        queryFn: getStorages
    });

    const handleSubmit = () => {
        mutate(productInfo);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProductInfo({
            ...productInfo,
            [name]: name === "supplierId" || name === "storageId" || name === "quantity"
                ? Number(value)
                : value
        });
    } 

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage("");
            }, 3500);
            return () => clearTimeout(timer);
        }
    }, [message]);

    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => setErrorMessage(""), 3500);
            return () => clearTimeout(timer);
        }
    }, [errorMessage]);

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div className="form add-product">
                    <h2>Додати товар</h2>

                    {message && <p style={{ color: 'green' }}>{message}</p>}
                    {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

                    <div>
                        <label>Назва товару:</label>
                        <input
                            type="text"
                            name="name"
                            value={productInfo.name}
                            onChange={handleChange}
                            placeholder="Введіть назву товару"
                        />
                    </div>

                    <div>
                        <label>Постачальник:</label>
                        <select
                            name="supplierId"
                            value={productInfo.supplierId ?? ''}
                            onChange={handleChange}
                        >
                            <option value="">-- Оберіть постачальника --</option>
                            {suppliers?.map(s => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Дата виготовлення:</label>
                        <input
                            type="date"
                            name="dateMade"
                            value={productInfo.dateMade}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Придатне до:</label>
                        <input
                            type="date"
                            name="expiresAt"
                            value={productInfo.expiresAt}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Склад:</label>
                        <select
                            name="storageId"
                            value={productInfo.storageId ?? ''}
                            onChange={handleChange}
                        >
                            <option value="">-- Оберіть склад --</option>
                            {storages?.map(s => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Кількість:</label>
                        <input
                            type="number"
                            name="quantity"
                            value={productInfo.quantity ?? ''}
                            onChange={handleChange}
                            placeholder="0.00"
                            step="0.01"
                        />
                    </div>

                    <Button variant="primary" onClick={handleSubmit} disabled={isPending}>
                        {isPending ? 'Додаємо...' : 'Додати товар'}
                    </Button>

                    {/*<button onClick={handleSubmit} disabled={isPending}>*/}
                        
                    {/*</button>*/}
                </div>

            </div>
        </div>
    );
}

export default ProductForm;