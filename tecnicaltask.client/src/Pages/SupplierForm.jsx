import { useMutation } from '@tanstack/react-query';
import { useState, useEffect } from "react";
import { addSupplier } from '../productsApi';
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';

function SupplierForm() {
    const initialSupplierInfo = {
        name: '',
        contactName: '',
        phone: '',
        email: '',
        address: ''
    };

    const [message, setMessage] = useState("");
    const [supplierInfo, setSupplierInfo] = useState(initialSupplierInfo);
    const [errorMessage, setErrorMessage] = useState("");

    const { mutate, isPending } = useMutation({
        mutationFn: addSupplier,
        onSuccess: (data) => {
            setMessage(data.message);
            setSupplierInfo(initialSupplierInfo);
        },
        onError: (error) => {
            const msg = error?.response?.data?.message || "Не вдалося додати постачальника";
            setErrorMessage(msg);
            setMessage("");
        }
    });

    const handleSubmit = () => {
        if (!supplierInfo.name.trim()) {
            setErrorMessage("Назва постачальника обовʼязкова");
            return;
        }
        const phonePattern = /^\+380\s\d{2}\s\d{3}\s\d{4}$/;

        if (!phonePattern.test(supplierInfo.phone)) {
            setErrorMessage("Номер телефону має бути у форматі +380XXXXXXXXX");
            return;
        }

        mutate(supplierInfo);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSupplierInfo({ ...supplierInfo, [name]: value });
    };

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => setMessage(""), 3500);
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
                <div className="form add-supplier">
                    <h2>Додати постачальника</h2>

                    {message && <p style={{ color: 'green' }}>{message}</p>}
                    {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

                    <div>
                        <label>Назва:</label>
                        <input
                            type="text"
                            name="name"
                            value={supplierInfo.name}
                            onChange={handleChange}
                            placeholder="ТОВ 'Продукти Плюс'"
                        />
                    </div>

                    <div>
                        <label>Контактна особа:</label>
                        <input
                            type="text"
                            name="contactName"
                            value={supplierInfo.contactName}
                            onChange={handleChange}
                            placeholder="Іван Іванович"
                        />
                    </div>

                    <div>
                        <label>Телефон:</label>
                        <input
                            type="tel"
                            name="phone"
                            value={supplierInfo.phone}
                            onChange={handleChange}
                            placeholder="+380 50 111 22 33"
                        />
                    </div>

                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={supplierInfo.email}
                            onChange={handleChange}
                            placeholder="example@email.com"
                        />
                    </div>

                    <div>
                        <label>Адреса:</label>
                        <input
                            type="text"
                            name="address"
                            value={supplierInfo.address}
                            onChange={handleChange}
                            placeholder="м. Київ, вул. Хрещатик, 1"
                        />
                    </div>
                    <Button variant="primary" onClick={handleSubmit} disabled={isPending}>
                        {isPending ? 'Додаємо...' : 'Додати склад'}
                    </Button>
                    {/*<button onClick={handleSubmit} disabled={isPending}>*/}
                    {/*    {isPending ? 'Додаємо...' : 'Додати постачальника'}*/}
                    {/*</button>*/}

                </div>

            </div>
        </div>
    );
}

export default SupplierForm;
