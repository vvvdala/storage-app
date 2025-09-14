import { useQuery, useMutation } from '@tanstack/react-query';
import { useState } from "react";
import { addProduct } from '../productsApi';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { editProduct, getSuppliers, getStorages } from '../productsApi';
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';

function ProductForm() {
    const location = useLocation();
    const product = location.state?.product;
    const [formData, setFormData] = useState(() => ({
        id: product?.id || '',
        name: product?.name || '',
        quantity: product?.quantity || '',
        dateMade: product?.dateMade || '',
        expiresAt: product?.expiresAt || '',
        supplierId: product?.supplierId || '',
        storageId: product?.storageId || '',
    }));

    const { mutate, isPending } = useMutation({
        mutationFn: editProduct,
        onSuccess: (data) => {
            alert(data.message);
        },
        onError: (error) => {
            alert("Не вдалося змінити товар.");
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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const dataToSend = {
            ...formData,
            id: Number(formData.id),
            supplierId: formData.supplierId === '' ? null : Number(formData.supplierId),
            storageId: formData.storageId === '' ? null : Number(formData.storageId),
            quantity: formData.quantity === '' ? null : Number(formData.quantity),
            dateMade: formData.dateMade || null,
            expiresAt: formData.expiresAt || null,
        };
        console.log('Sending to server:', dataToSend);
        mutate(dataToSend);
    }

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div className="form edit-product">
                    <h2>Редагувати товар</h2>
                    <div>
                        <label>Назва товару:</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Введіть назву товару"
                        />
                    </div>

                    <div>
                        <label>Постачальник:</label>
                        <select
                            name="supplierId"
                            value={formData.supplierId ?? ''}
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
                            value={formData.dateMade}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Придатне до:</label>
                        <input
                            type="date"
                            name="expiresAt"
                            value={formData.expiresAt}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Склад:</label>
                        <select
                            name="storageId"
                            value={formData.storageId ?? ''}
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
                            value={formData.quantity ?? ''}
                            onChange={handleChange}
                            placeholder="0.00"
                            step="0.01"
                        />
                    </div>
                    <Button variant="primary" onClick={handleSubmit} disabled={isPending}>
                        {isPending ? 'Додаємо...' : 'Редагувати товар'}
                    </Button>
                    {/*<button onClick={handleSubmit} disabled={isPending}>*/}
                    {/*    {isPending ? 'Редагуємо...' : 'Редагувати товар'}*/}
                    {/*</button>*/}


                </div>
                
            </div>

        </div>
    );
}

export default ProductForm;